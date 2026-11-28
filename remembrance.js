(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const card = $('remembranceCard');
  const dialog = $('remembranceDialog');
  const list = $('remembranceList');
  const periodButtons = [...dialog.querySelectorAll('[data-remembrance-period]')];
  const dayMs = 86_400_000;
  let translate, arabic, numbers;
  let entries, failed = false;
  let today = 0, automaticPeriod = 'morning', readerPeriod = 'morning', lastCard;

  const words = (value, period) => typeof value === 'string' ? value : value[period];
  const reference = entry => arabic ? entry.arReference : entry.reference;
  const span = (tag, text, className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function renderCard() {
    if (!entries?.length) return;
    const index = ((today + Number(automaticPeriod === 'evening')) % entries.length + entries.length) % entries.length;
    const key = automaticPeriod + index;
    if (key === lastCard) return;
    lastCard = key;
    const entry = entries[index];
    $('remembranceHeading').textContent = translate(automaticPeriod === 'morning' ? 'Morning remembrance' : 'Evening remembrance');
    $('remembranceArabic').textContent = entry.arPreview || words(entry.ar, automaticPeriod);
    const meaning = $('remembranceMeaning');
    meaning.textContent = arabic ? '' : entry.enPreview || words(entry.en, automaticPeriod);
    meaning.hidden = arabic;
    const count = entry.repeat ? ' · ×' + numbers.format(entry.repeat) : '';
    $('remembranceSource').textContent = reference(entry) + count;
    card.hidden = false;
  }

  function update(dateKey, day, now) {
    today = Math.floor(Date.parse(dateKey + 'T00:00:00Z') / dayMs);
    const localHour = new Date(now).getHours();
    const hasTimes = day?.valid && day.fajr && day.asr && day.fajr < day.asr;
    const morning = hasTimes ? now >= +day.fajr && now < +day.asr : localHour >= 6 && localHour < 15;
    automaticPeriod = morning ? 'morning' : 'evening';
    renderCard();
  }

  function renderReader() {
    for (const button of periodButtons)
      button.setAttribute('aria-pressed', button.dataset.remembrancePeriod === readerPeriod);
    list.scrollTop = 0;
    if (!entries) {
      const status = failed ? 'Could not load remembrance. Reopen Salah and try again.' : 'Loading remembrance…';
      list.replaceChildren(span('p', translate(status)));
      return;
    }
    list.replaceChildren(...entries.map(entry => {
      const item = document.createElement('section');
      item.className = 'remembrance-entry';
      const quote = span('p', words(entry.ar, readerPeriod), 'remembrance-arabic');
      quote.lang = 'ar'; quote.dir = 'rtl';
      item.append(span('h3', arabic ? entry.arTitle : entry.title), quote);
      if (!arabic) item.append(span('p', words(entry.en, readerPeriod), 'remembrance-meaning'));
      const footer = document.createElement('div');
      footer.className = 'remembrance-footer';
      const source = span('a', reference(entry));
      source.href = entry.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      footer.append(source);
      if (entry.repeat) footer.append(span('span', translate('Repeat {count} times', { count:numbers.format(entry.repeat) })));
      item.append(footer);
      return item;
    }));
  }

  function open() {
    if (dialog.open) return;
    readerPeriod = automaticPeriod;
    renderReader();
    dialog.showModal();
  }

  function close() {
    if (!dialog.open) return false;
    dialog.close();
    return true;
  }

  async function loadEntries() {
    try {
      const response = await fetch('./remembrance.json');
      if (!response.ok) throw new Error('Remembrance unavailable');
      const data = await response.json();
      if (!Array.isArray(data) || !data.length) throw new Error('Remembrance is empty');
      entries = data;
      failed = false;
    } catch {
      failed = true;
    }
    renderCard();
    if (dialog.open) renderReader();
  }

  function init(t, isArabic, locale) {
    translate = t;
    arabic = isArabic;
    numbers = new Intl.NumberFormat(locale === 'ar' ? 'ar-u-nu-arab' : locale);
    $('closeRemembrance').addEventListener('click', close);
    for (const button of periodButtons) button.addEventListener('click', () => {
      readerPeriod = button.dataset.remembrancePeriod;
      renderReader();
    });
    void loadEntries();
    window.addEventListener('online', () => {
      if (failed) void loadEntries();
    });
  }

  window.SalahRemembrance = { init, update, open, close };
})();
