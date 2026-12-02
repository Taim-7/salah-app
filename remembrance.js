(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const dialog = $('remembranceDialog');
  const list = $('remembranceList');
  const picker = $('remembrancePicker');
  const periodButtons = [...dialog.querySelectorAll('[data-remembrance-period]')];
  let translate, arabic, numbers;
  let entries, request, failed = false;
  let readerPeriod = 'morning', selectedEntry;

  const words = (value, period) => typeof value === 'string' ? value : value[period];
  const reference = entry => arabic ? entry.arReference : entry.reference;
  const span = (tag, text, className) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function periodAt(day, now) {
    const localHour = new Date(now).getHours();
    const hasTimes = day?.valid && day.fajr && day.asr && day.fajr < day.asr;
    const morning = hasTimes ? now >= +day.fajr && now < +day.asr : localHour >= 6 && localHour < 15;
    return morning ? 'morning' : 'evening';
  }

  function renderReader() {
    for (const button of periodButtons)
      button.setAttribute('aria-pressed', button.dataset.remembrancePeriod === readerPeriod);
    list.scrollTop = 0;
    picker.hidden = !entries;
    if (!entries) {
      const status = failed ? 'Could not load remembrance. Reopen Salah and try again.' : 'Loading remembrance…';
      list.replaceChildren(span('p', translate(status)));
      return;
    }
    const readings = entries.filter(entry => !entry.period || entry.period === readerPeriod);
    picker.replaceChildren(new Option(translate('Jump to a reading'), ''),
      ...readings.map(entry => new Option(arabic ? entry.arTitle : entry.title, entry.id)));
    list.replaceChildren(...readings.map(entry => {
      const item = document.createElement('section');
      item.className = 'remembrance-entry';
      item.dataset.adhkar = entry.id;
      const header = document.createElement('header');
      header.append(span('h3', arabic ? entry.arTitle : entry.title));
      if (entry.repeat) header.append(span('span',
        translate('Repeat {count} times', { count:numbers.format(entry.repeat) }), 'remembrance-repeat'));
      item.append(header);
      if (arabic) {
        const quote = span('p', words(entry.ar, readerPeriod), 'remembrance-arabic');
        quote.lang = 'ar';
        quote.dir = 'rtl';
        item.append(quote);
      } else {
        const reading = document.createElement('div');
        reading.className = 'remembrance-reading';
        reading.append(span('span', 'Transliteration', 'remembrance-label'),
          span('p', words(entry.transliteration, readerPeriod), 'remembrance-transliteration'));
        const meaning = document.createElement('div');
        meaning.className = 'remembrance-meaning';
        meaning.append(span('span', 'Meaning', 'remembrance-label'), span('p', words(entry.en, readerPeriod)));
        item.append(reading, meaning);
      }
      const footer = document.createElement('div');
      footer.className = 'remembrance-footer';
      for (const ref of [entry, entry.evidence].filter(Boolean)) {
        const source = span('a', reference(ref));
        source.href = ref.url;
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        footer.append(source);
      }
      item.append(footer);
      if (entry.note) item.append(span('p', (arabic && entry.arNote) || entry.note, 'remembrance-note'));
      return item;
    }));
  }

  function revealEntry() {
    if (!selectedEntry || !entries) return;
    const entry = [...list.children].find(item => item.dataset.adhkar === selectedEntry);
    selectedEntry = null;
    if (!entry) return;
    const previous = list.querySelector('.remembrance-selected');
    if (previous) {
      previous.classList.remove('remembrance-selected');
      previous.removeAttribute('tabindex');
    }
    picker.value = entry.dataset.adhkar;
    entry.tabIndex = -1;
    entry.classList.add('remembrance-selected');
    entry.focus({ preventScroll:true });
    entry.scrollIntoView({ block:'start' });
  }

  function load() {
    if (!entries && !request) request = loadEntries().finally(() => { request = null; });
  }

  function open(period, entry) {
    readerPeriod = period;
    selectedEntry = entry;
    renderReader();
    if (!dialog.open) dialog.showModal();
    revealEntry();
    load();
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
    if (dialog.open) {
      renderReader();
      revealEntry();
    }
  }

  function init(t, isArabic, locale) {
    translate = t;
    arabic = isArabic;
    numbers = new Intl.NumberFormat(locale === 'ar' ? 'ar-u-nu-arab' : locale);
    $('closeRemembrance').addEventListener('click', close);
    picker.addEventListener('change', () => {
      selectedEntry = picker.value;
      revealEntry();
    });
    for (const button of periodButtons) button.addEventListener('click', () => {
      readerPeriod = button.dataset.remembrancePeriod;
      selectedEntry = null;
      renderReader();
    });
    window.addEventListener('online', () => {
      if (dialog.open && failed) load();
    });
  }

  window.SalahRemembrance = { init, periodAt, open, close };
})();
