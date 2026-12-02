(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const dialog = $('remembranceDialog');
  const list = $('remembranceList');
  const switcher = dialog.querySelector('.remembrance-switch');
  const periodButtons = [...switcher.querySelectorAll('[data-remembrance-period]')];
  let translate, arabic, numbers;
  let entries, request, failed = false;
  let readerPeriod = 'morning', selectedEntry;

  const words = (value, period) => typeof value === 'string' ? value : value[period];
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function periodAt(day, now) {
    const localHour = new Date(now).getHours();
    const hasTimes = day?.valid && day.fajr && day.asr && day.fajr < day.asr;
    const morning = hasTimes ? now >= +day.fajr && now < +day.asr : localHour >= 6 && localHour < 15;
    return morning ? 'morning' : 'evening';
  }

  function readingPart(title, text, className, language) {
    const part = element('div', '', className);
    const para = element('p', text, language === 'ar' ? 'remembrance-arabic' : '');
    para.lang = language;
    para.dir = language === 'ar' ? 'rtl' : 'ltr';
    if (title) part.append(element('span', translate(title), 'remembrance-label'));
    part.append(para);
    return part;
  }

  function renderEntry(entry) {
    const item = element('section', '', 'remembrance-entry');
    item.dataset.adhkar = entry.id;
    const header = document.createElement('header');
    header.append(element('h3', arabic ? entry.arTitle : entry.title));
    if (entry.repeat) header.append(element('span',
      translate('Repeat {count} times', { count:numbers.format(entry.repeat) }), 'remembrance-badge'));
    item.append(header);

    const text = element('div', '', 'remembrance-text');
    text.append(readingPart(arabic ? '' : 'Arabic', words(entry.ar, readerPeriod), 'remembrance-original', 'ar'));
    if (!arabic) text.append(
      readingPart('Transliteration', words(entry.transliteration, readerPeriod), 'remembrance-reading', 'en-GB'),
      readingPart('English translation', words(entry.en, readerPeriod), 'remembrance-meaning', 'en-GB')
    );
    item.append(text);

    const background = arabic ? entry.arBackground : entry.background;
    if (background) {
      const context = element('aside', '', 'remembrance-background');
      context.append(element('strong', translate('Background')), element('p', background));
      item.append(context);
    }
    const note = arabic ? entry.arNote : entry.note;
    if (note) item.append(element('p', note, 'remembrance-note'));
    const footer = element('div', '', 'remembrance-footer');
    for (const ref of [entry, entry.evidence].filter(Boolean)) {
      const source = element('a', arabic ? ref.arReference : ref.reference);
      source.href = ref.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      footer.append(source);
    }
    item.append(footer);
    return item;
  }

  function renderReader() {
    const target = selectedEntry && entries?.find(entry => entry.id === selectedEntry);
    if (target && target.period !== 'both') readerPeriod = target.period;
    const general = readerPeriod === 'general';
    $('remembranceTitle').textContent = translate(general ? 'Anytime remembrance' : 'Morning and evening adhkar');
    switcher.hidden = general;
    for (const button of periodButtons) {
      button.setAttribute('aria-pressed', button.dataset.remembrancePeriod === readerPeriod);
    }
    list.scrollTop = 0;
    if (!entries) {
      const status = failed ? 'Could not load remembrance. Reopen Salah and try again.' : 'Loading remembrance…';
      list.replaceChildren(element('p', translate(status)));
      return;
    }
    const readings = entries.filter(entry => entry.period === readerPeriod || (!general && entry.period === 'both'));
    list.replaceChildren(...readings.map(renderEntry));
  }

  function revealEntry() {
    if (!selectedEntry || !entries) return;
    const entry = [...list.children].find(item => item.dataset.adhkar === selectedEntry);
    selectedEntry = null;
    if (!entry) return;
    entry.tabIndex = -1;
    entry.classList.add('remembrance-selected');
    entry.focus({ preventScroll:true });
    entry.scrollIntoView({ block:'start' });
  }

  function load() {
    if (!entries && !request) request = loadEntries().finally(() => { request = null; });
  }

  function open(period, entry) {
    readerPeriod = period || 'morning';
    selectedEntry = entry === 'worship-allah-alone' ? 'sovereignty' : entry;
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
