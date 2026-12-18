const key = 'compound.ux-proposal.v1';
const dialog = $('dialog');
const system = matchMedia('(prefers-color-scheme: dark)');
let state, id, routes, lang, locale, t, toastTimer, toastAction, checkTimer;
let mode = 'chart';
let scenario = '';
let page = 1;
let filter = '';
let search = '';
let order = 'recent';
let editing = null;
let introPage = null;
let onDismiss = null;

let status = 'checking';
let offered = false;
let storageOk = true;
const demoNames = [
  'Hillside home',
  'Rainy day fund',
  'First apartment',
  'Bridge financing',
  'Madrid offer',
  'City studio',
  'Six month reserve',
  'Education fund',
  'Family loan',
  'Promotion',
  'Mortgage refinance',
  'Holiday deposit',
  'Long-term savings',
  'Car financing',
  'Barcelona offer',
  'Zero interest loan',
  'Annual bonus',
  'Retirement plan',
  'Renovation',
  'Part-time role',
];
function seed() {
  return demoNames.map((name, i) => {
    const type = IDS[i % 5];
    const fields = textsOf(emptyInputs(), type, 'en-GB');
    Object.assign(
      fields,
      [
        { amount: String(180000 + i * 8000), rate: i === 15 ? '0' : String(2 + i / 10) },
        { months: String(6 + i), compounding: COMPOUNDING[i % 3] },
        { years: String(5 + i), monthly: String(i * 50) },
        { principal: String(i * 1000), solve: SOLVE[i % 4] },
        {
          gross: String(25000 + i * 1200),
          salaryMode: i === 9 ? 'compare' : 'single',
          payments: i === 14 ? '14' : '12',
        },
      ][i % 5],
    );
    return { name, type, fields, format: 'en-GB', uid: i + 1 };
  });
}
function fresh(demo = true) {
  return {
    doc: emptyInputs(),
    records: demo ? seed() : [],
    off: [],
    language: '',
    format: '',
    theme: 'system',
    hand: 'right',
    onboarded: demo,
    version: '0.1.13',
    seen: '0.1.13',
    install: 'available',
  };
}
function restore() {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fresh();
    try {
      const loaded = JSON.parse(raw);
      const doc = normalizeInputs(loaded.doc);
      if (!doc || !Array.isArray(loaded.records) || !Array.isArray(loaded.off)) throw Error();
      return { ...fresh(false), ...loaded, doc };
    } catch {
      localStorage.setItem(key + '.corrupt', raw);
      return fresh(false);
    }
  } catch {
    storageOk = false;
    return fresh();
  }
}
function persist() {
  try {
    if (scenario === 'storage') throw Error();
    localStorage.setItem(key, JSON.stringify(state));
    storageOk = true;
    return true;
  } catch {
    storageOk = false;
    if ($('footer span')) $('footer span').textContent = t('error.notSaved');
    toast(t('error.notSaved'));
    return false;
  }
}
function toast(message, label, action) {
  clearTimeout(toastTimer);
  toastAction = action;
  $('#toast').innerHTML = message + (action ? btn('toast', label, 'quiet') : '');
  toastTimer = setTimeout(() => $('#toast').replaceChildren(), action ? 9500 : 4500);
}
function visit(route) {
  if (location.hash === '#' + route) render();
  else location.hash = route;
}
function appearance() {
  document.documentElement.classList.toggle(
    'dark',
    state.theme === 'dark' || (state.theme === 'system' && system.matches),
  );
  document.documentElement.dataset.hand = state.hand;
}
system.onchange = appearance;
function render() {
  lang = resolveLanguage(navigator.languages, state.language);
  t = translator(lang);
  locale = resolveFormat(navigator.languages, state.format, lang);
  state.doc = alignInputs(state.doc, locale);
  routes = [...IDS.filter((x) => !state.off.includes(x)), 'settings'];
  id = location.hash.slice(1);
  if (![...routes, 'saved'].includes(id)) {
    id = routes[0];
    history.replaceState(null, '', '#' + id);
  }
  document.documentElement.lang = lang;
  document.title = titleOf(id) + ' · Compound';
  appearance();
  shell();
  $('footer span').textContent =
    storageOk && scenario !== 'storage' ? $('footer span').textContent : t('error.noStorage');
  $('main').innerHTML = id === 'settings' ? settings() : id === 'saved' ? library() : calculator();
  if (id === 'saved') list();
  else if (id === 'settings') check();
  else refresh();
}
function refresh() {
  const texts = textsOf(state.doc, id, locale);
  const out = calculate(id, texts, locale);
  for (const input of document.querySelectorAll('[data-number]')) {
    const field = input.id;
    const err = out.errors?.[field];
    input.setAttribute('aria-invalid', Boolean(err));
    $('#err-' + field).textContent = err ? t(err.key, err.params) : '';
    const slider = $('[data-range="' + field + '"]');
    if (slider) {
      slider.value = parseNumber(texts[field], locale).value ?? slider.min;
      slider.style.setProperty(
        '--progress',
        (100 * (slider.value - slider.min)) / (slider.max - slider.min) + '%',
      );
    }
  }
  $('[data-act=save]').disabled = !out.results;
  for (const el of [$('#output'), $('#schedule')]) el.classList.toggle('stale', !!out.errors);
  if (out.errors) {
    for (const control of document.querySelectorAll('#schedule button')) control.disabled = true;
    if (!$('#output').innerHTML)
      $('#output').innerHTML = '<div class="panel">' + tr('Check your inputs', 'Revisa los datos') + '</div>';
    return;
  }
  const { values } = validate(id, texts, locale);
  $('#output').innerHTML = out.error
    ? '<div class="panel error">' + t(out.error.key) + '</div>'
    : resultsView(out, values);
  $('#schedule').innerHTML = out.table ? scheduleView(out.table, values) : '';
  const amount = $('.hero b');
  if (amount && amount.textContent.length > 10) amount.style.fontSize = 'clamp(23px,3vw,36px)';
}
function changeField(field, value) {
  state.doc = setInput(state.doc, id, field, value).state;
  persist();
}
document.addEventListener('input', ({ target: el }) => {
  if (el.id === 'search') {
    search = el.value;
    page = 1;
    list();
  } else if (el.dataset.number || el.dataset.range) {
    const field = el.dataset.range || el.id;
    if (el.dataset.range) $('#' + field).value = formatInput(Number(el.value), locale);
    changeField(field, $('#' + field).value);
    refresh();
  }
});
document.addEventListener('focusout', ({ target: el }) => {
  if (!el.dataset.number) return;
  const { value, error } = parseNumber(el.value, locale);
  if (!error && el.isConnected && formatInput(value, locale) !== el.value) {
    el.value = formatInput(value, locale);
    changeField(el.id, el.value);
    refresh();
  }
});
function modal(title, body, close = null) {
  onDismiss = close;
  dialog.innerHTML = `<div class="row"><h2 id="dialogTitle">${title}</h2>${btn('close', icon('close'), 'quiet', 'aria-label="' + t('whatsNew.close') + '"')}</div>${body}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  (dialog.querySelector('[autofocus]') || dialog.querySelector('button')).focus();
}
function dismiss() {
  if (!dialog.open) return;
  dialog.close();
  introPage = null;
  onDismiss?.();
  onDismiss = null;
}
dialog.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
});

function library() {
  return `<div class="heading"><h1>${tr('Saved scenarios', 'Escenarios guardados')}</h1>${btn('new', icon('plus') + tr('New scenario', 'Nuevo escenario'), 'primary')}</div>
    <section class="panel"><div class="filters"><label>${tr('Search', 'Buscar')}<input type="search" id="search" value="${html(search)}"></label>
    ${select('filter', tr('Calculator', 'Calculadora'), { '': tr('All', 'Todos'), ...Object.fromEntries(IDS.map((x) => [x, nameOf(x)])) }, filter)}
    ${select('order', tr('Sort by', 'Ordenar por'), { recent: tr('Recently saved', 'Recientes'), name: tr('Name', 'Nombre'), type: tr('Calculator', 'Calculadora') }, order)}</div>
    <div id="list"></div></section>`;
}
const recordDoc = (r) =>
  alignInputs({ version: 1, format: r.format, inputs: { [r.type]: r.fields } }, locale);
function list() {
  const matches =
    scenario === 'empty'
      ? []
      : state.records.filter(
          (r) => (!filter || r.type === filter) && r.name.toLowerCase().includes(search.trim().toLowerCase()),
        );
  if (order !== 'recent') matches.sort((a, b) => a[order].localeCompare(b[order], lang));
  const pages = Math.ceil(matches.length / 6);
  page = Math.max(1, Math.min(pages, page));
  const rows = matches.slice(6 * (page - 1), 6 * page);
  $('#list').innerHTML = !rows.length
    ? '<p>' +
      tr(
        'No scenarios found. Change filters or save a calculation.',
        'Sin resultados. Cambia los filtros o guarda un cálculo.',
      ) +
      '</p>'
    : `<div class="row bulk"><label><input type="checkbox" id="all"> ${tr('Select page', 'Seleccionar página')}</label>${btn('bulk', tr('Delete selected', 'Eliminar selección'), 'danger', 'disabled')}</div>` +
      rows
        .map((r) => {
          const out = calculate(r.type, recordDoc(r).inputs[r.type], locale);
          return `<div class="row record"><input type="checkbox" data-uid="${r.uid}" aria-label="${html(r.name)}">
        ${btn('open/' + r.uid, html(r.name) + '<small>' + nameOf(r.type) + ' · ' + t('result.' + out.results[0].key) + '</small>', 'quiet')}
        <strong>${display(out.results[0])}</strong>
        ${btn('menu/' + r.uid, icon('menu'), 'quiet', 'aria-label="' + tr('Actions', 'Acciones') + ' · ' + html(r.name) + '"')}</div>`;
        })
        .join('') +
      `<div class="row pager">${btn('prev', '←', '', page === 1 ? 'disabled' : 'aria-label="' + tr('Previous', 'Anterior') + '"')}<span>${page} / ${pages} · ${matches.length}</span>${btn('next', '→', '', page === pages ? 'disabled' : 'aria-label="' + t('onboarding.next') + '"')}</div>`;
}
function saveForm(record = null) {
  editing = record;
  modal(
    tr('Save scenario', 'Guardar escenario'),
    `<form><label>${tr('Scenario name', 'Nombre del escenario')}<input id="recordName" autofocus required maxlength="64" pattern=".*\\S.*" value="${html(record?.name ?? nameOf(id) + ' ' + (state.records.length + 1))}"></label>
    <button class="primary">${tr('Save', 'Guardar')}</button></form>`,
  );
  $('#recordName').select();
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const name = $('#recordName').value.trim();
    if (scenario === 'empty') scenario = '';
    const item = {
      uid: editing?.uid ?? Date.now(),
      name,
      type: id,
      fields: textsOf(state.doc, id, locale),
      format: locale,
    };
    state.records = [item, ...state.records.filter((x) => x.uid !== item.uid)];
    dismiss();
    editing = null;
    render();
    search = filter = '';
    order = 'recent';
    page = 1;
    if (persist()) toast(tr('Scenario saved', 'Escenario guardado'), nameOf('saved'), () => visit('saved'));
  };
}
function openRecord(r, edit) {
  if (state.off.includes(r.type)) {
    if (!confirm(tr('Enable this calculator?', '¿Activar esta calculadora?'))) return;
    state.off = state.off.filter((x) => x !== r.type);
  }
  editing = edit ? r : null;
  state.doc = { ...state.doc, inputs: { ...state.doc.inputs, [r.type]: recordDoc(r).inputs[r.type] } };
  persist();
  dismiss();
  visit(r.type);
}
function preferences(themeOnly = false) {
  const auto = t('settings.automatic');
  const theme = select(
    'theme',
    t('settings.theme'),
    { system: auto, light: t('settings.themeLight'), dark: t('settings.themeDark') },
    state.theme,
  );
  if (themeOnly) return theme;
  return (
    select('language', t('settings.language'), { '': auto, ...LANGUAGE_NAMES }, state.language) +
    select(
      'format',
      t('settings.format'),
      {
        '': auto,
        ...Object.fromEntries(
          FORMATS.map((x) => [
            x,
            FORMAT_NAMES[x] +
              ' · ' +
              formatMoney(12345.5, x) +
              ' · ' +
              new Date(2026, 9, 15).toLocaleDateString(x),
          ]),
        ),
      },
      state.format,
    ) +
    select(
      'hand',
      t('settings.hand'),
      { right: t('settings.handRight'), left: t('settings.handLeft') },
      state.hand,
    ) +
    theme
  );
}
function settings() {
  const block = (name, body) =>
    '<section class="panel"><h2>' + t('settings.' + name) + '</h2>' + body + '</section>';
  return `<div class="heading"><h1>${nameOf('settings')}</h1></div><div class="grid settings"><div>
    ${block('preferences', preferences())}
    ${block('modules', IDS.map((x) => `<label class="picker">${nameOf(x)}<input type="checkbox" data-module="${x}" ${state.off.includes(x) ? '' : 'checked'}></label>`).join(''))}
    </div><div>${block('backup', '<p>' + tr('JSON includes current calculator inputs only. Saved scenarios and preferences stay on this device.', 'El JSON incluye solo los datos actuales. Los escenarios y preferencias quedan en este dispositivo.') + '</p><div class="actions">' + btn('export', t('settings.export')) + btn('import', t('settings.import')) + btn('erase', t('settings.reset'), 'danger') + '</div>')}
    ${block('help', '<div class="actions">' + btn('intro', t('settings.onboarding')) + btn('notes', t('settings.whatsNew')) + '</div>')}
    ${block('app', (state.install === 'available' ? btn('install', t('settings.install')) : '') + '<div role="status" id="status"></div>')}</div></div>`;
}
function versionLine() {
  if (!$('#status')) return;
  const date = new Date(state.version === '0.1.13' ? '2026-10-30T23:32:05.862Z' : '2026-11-10T12:00Z');
  $('#status').innerHTML =
    '<p>' +
    t('version.running', { version: state.version, date: date.toLocaleDateString(locale) }) +
    ' · ' +
    t('version.' + status, { version: '0.1.14' }) +
    '</p>' +
    (status === 'available'
      ? btn('update', t('settings.update'), 'primary')
      : status === 'checking'
        ? '<progress></progress>'
        : btn('check', tr('Check again', 'Comprobar de nuevo'), 'quiet'));
}
function check() {
  clearTimeout(checkTimer);
  status = 'checking';
  versionLine();
  checkTimer = setTimeout(() => {
    status =
      scenario === 'offline' || !navigator.onLine
        ? 'unknown'
        : ['update', 'failure'].includes(scenario) && state.version === '0.1.13'
          ? 'available'
          : 'current';
    versionLine();
    if (status === 'available' && !offered) {
      offered = true;
      toast(t('toast.update'), t('settings.update'), update);
    }
  }, 700);
}
function update() {
  clearTimeout(checkTimer);
  status = 'checking';
  versionLine();
  checkTimer = setTimeout(() => {
    if (scenario === 'failure' || !navigator.onLine) {
      toast(t('error.updateFailed'));
      check();
      return;
    }
    state.version = '0.1.14';
    scenario = '';
    persist();
    check();
    if (!dialog.open) notes(true);
  }, 1050);
}
function notes(unread = false) {
  const raw = lang === 'es' ? noteses : notesen;
  const entries = parseNotes(
    state.version === '0.1.14' ? raw.replace('## Unreleased', '## 0.1.14 - 2026-11-10') : raw,
  );
  const items = unread
    ? nextSeen({ entries, seen: state.seen, running: state.version, loaded: true, blocked: dialog.open }).show
    : entries;
  if (!items.length) return;
  modal(
    t('whatsNew.title'),
    items
      .map(
        (x) =>
          '<h3>' +
          t('whatsNew.version', {
            version: x.version,
            date: new Date(x.date + 'T12:00').toLocaleDateString(lang, { dateStyle: 'long' }),
          }) +
          '</h3><ul>' +
          x.notes
            .map(
              (n) =>
                '<li>' +
                textParts(n)
                  .map((p) => {
                    const text = p.key ? '<kbd>' + html(p.text) + '</kbd>' : html(p.text);
                    return p.strong ? '<b>' + text + '</b>' : text;
                  })
                  .join('') +
                '</li>',
            )
            .join('') +
          '</ul>',
      )
      .join('') + btn('close', t('whatsNew.close')),
    () => {
      state.seen = state.version;
      persist();
    },
  );
}
function intro(i = 0) {
  introPage = Math.max(0, Math.min(i, 1));
  modal(
    introPage ? t('onboarding.offline.title') : tr('Five calculators', 'Cinco calculadoras'),
    '<div class="drawing">' +
      (introPage ? logo : IDS.map(icon).join('')) +
      '</div><p>' +
      (introPage
        ? tr(
            'Calculations work offline. In this demo, installation and updates in Settings are simulated.',
            'Los cálculos funcionan sin conexión. La instalación y las actualizaciones en Ajustes son simuladas.',
          )
        : tr(
            'Explore loans, deposits, savings, simple interest and salary. Results change as you type. Your last values stay on this device.',
            'Explora préstamos, depósitos, ahorro, interés simple y sueldo. Los resultados se actualizan al escribir y los datos se guardan en este dispositivo.',
          )) +
      '</p><div class="row"><span>' +
      (introPage + 1) +
      ' / 2</span>' +
      (introPage
        ? btn('close', t('onboarding.start'), 'primary')
        : btn('close', t('onboarding.skip')) + btn('advance', t('onboarding.next'), 'primary')) +
      '</div>',
    () => {
      state.onboarded = true;
      persist();
    },
  );
}

function review() {
  modal(
    'Prototype review',
    `<div class="stack">
    ${btn('system', 'Design system')}${btn('rationale', 'Design rationale')}${btn('parity', 'Functional parity')}
    ${preferences(true)}
    ${select('scenario', 'Simulation', { '': 'Normal', loading: 'Loading', empty: 'Empty library', error: 'Read error', storage: 'Storage unavailable', offline: 'Offline', update: 'Update available', failure: 'Update fails', install: 'Install available', first: 'New device' }, scenario)}
    ${btn('restore', 'Reset demonstration data', 'danger')}</div>`,
  );
}
function showcase() {
  modal(
    'Design system',
    `<div class="stack">${preferences(true)}
    <h3>Semantic palette</h3><div class="swatches">${['page', 'paper', 'ink', 'sub', 'line', 'action', 'accent', 'sky', 'gold', 'danger'].map((x) => '<span><i style="background:var(--' + x + ')"></i>' + x + '</span>').join('')}</div>
    <h1>Geist · 34</h1><h2>Section · 19</h2><p>Body · 15 &nbsp; <small>Caption · 13</small></p>
    <p>4 px spacing unit · 9 px controls · 16 px panels · 160 ms transitions · 3 px focus ring</p>
    <div class="actions">${Object.keys(paths).map(icon).join('')}</div>
    <div class="actions">${btn('review', 'Review', 'primary')}${btn('rationale', 'Read more')}${btn('close', 'Dismiss', 'quiet')}${btn('close', 'Disabled', '', 'disabled')}</div>
    <label>Read only<input readonly value="€969.36"></label><label>Required<input required aria-invalid="true" placeholder="Amount"><small class="error">Enter a number.</small></label>
    <div class="seg" id="sampleTabs"><button aria-pressed="true">Chart</button><button aria-pressed="false">Table</button></div>
    <div class="panel" id="sampleChart"><div class="bar" style="--ratio:68%"></div><p>Principal · 68% &nbsp; Interest · 32%</p></div>
    <div id="sampleTable" hidden><table><tr><th>Principal</th><th>Interest</th></tr><tr><td>68%</td><td>32%</td></tr></table></div>
    <label>Loading <progress></progress></label><div class="panel">No saved calculations</div>
    <table><tr><th>Year</th><th>Balance</th></tr><tr><td>25</td><td>€0.00</td></tr></table>
    ${btn('browse', 'Inspect search, filters and record actions')}${btn('review', 'Back to review')}</div>`,
  );
  $('#sampleTabs').onclick = (event) => {
    if (!event.target.matches('button')) return;
    for (const tab of $('#sampleTabs').children) tab.setAttribute('aria-pressed', tab === event.target);
    $('#sampleChart').hidden = event.target.textContent === 'Table';
    $('#sampleTable').hidden = !$('#sampleChart').hidden;
  };
  const sample = dialog.querySelector('[required]');
  sample.oninput = () => {
    const err = parseNumber(sample.value, locale).error;
    sample.nextElementSibling.textContent = err ? t(err.key, err.params) : '';
    sample.setAttribute('aria-invalid', !!err);
  };
}
function simulate(value) {
  dismiss();
  scenario = value;
  offered = false;
  $('#toast').replaceChildren();
  if (value === 'empty') {
    search = filter = '';
    visit('saved');
  } else if (['error', 'loading'].includes(value)) {
    modal(
      value === 'error' ? 'Cannot read local scenarios' : 'Loading scenarios…',
      (value === 'loading' ? '<progress></progress>' : '') +
        btn('browse', value === 'error' ? 'Retry' : 'Finish loading'),
    );
  } else if (value === 'storage') {
    render();
    toast(t('error.noStorage'));
  } else if (value === 'first') intro();
  else if (value) {
    if (value === 'install') state.install = 'available';
    if (['failure', 'update'].includes(value)) state.version = state.seen = '0.1.13';
    visit('settings');
  } else {
    persist();
    render();
    check();
  }
}
function resetDevice(demo) {
  if (
    !confirm(
      demo
        ? 'Replace all prototype data with the original examples?'
        : t('reset.confirm') +
            ' ' +
            tr('Saved scenarios will also be deleted.', 'También se eliminarán los escenarios.'),
    )
  )
    return;
  try {
    if (scenario === 'storage') {
      dismiss();
      throw Error();
    }
    localStorage.removeItem(key + '.corrupt');
    localStorage.removeItem(key);
  } catch {
    toast(t('error.resetFailed'));
    return;
  }
  clearTimeout(checkTimer);
  dismiss();
  state = fresh(demo);
  scenario = filter = search = '';
  editing = null;
  page = 1;
  mode = 'chart';
  order = 'recent';
  $('#toast').replaceChildren();
  history.replaceState(null, '', '#loan');
  render();
  persist();
  check();
  if (!demo) intro();
}
function download() {
  const link = document.createElement('a');
  const now = new Date();
  const stamp = new Date(+now - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 19)
    .replace('T', '-')
    .replaceAll(':', '');
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(state.doc, null, 2)], { type: 'application/json' }),
  );
  link.download = 'pwa-financial-calculator-' + stamp + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
$('#upload').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let doc;
  try {
    doc = normalizeInputs(JSON.parse(await file.text()));
  } catch {
    return toast(t('error.invalidJson'));
  }
  if (!doc) return toast(t('error.notBackup'));
  if (!confirm(t('import.confirm'))) return;
  const previous = state.doc;
  state.doc = alignInputs(doc, locale);
  if (persist())
    toast(t('toast.imported'), t('toast.undo'), () => {
      state.doc = alignInputs(previous, locale);
      persist();
      render();
    });
  render();
};

document.addEventListener('change', ({ target: el }) => {
  const { select: pref, module } = el.dataset;
  if (el.id === 'all' || el.dataset.uid) {
    const boxes = [...document.querySelectorAll('[data-uid]')];
    if (el.id === 'all') boxes.forEach((b) => (b.checked = el.checked));
    $('#all').checked = boxes.every((b) => b.checked);
    $('[data-act=bulk]').disabled = !boxes.some((b) => b.checked);
  } else if (module) {
    state.off = el.checked ? state.off.filter((x) => x !== module) : [...state.off, module];
    persist();
    render();
    $('[data-module="' + module + '"]').focus({ preventScroll: true });
  } else if (pref === 'route') visit(el.value);
  else if (pref === 'scenario') simulate(el.value);
  else if (pref === 'filter' || pref === 'order') {
    if (pref === 'filter') filter = el.value;
    else order = el.value;
    page = 1;
    list();
  } else if (pref) {
    state[pref] = el.value;
    render();
    persist();
    if (!dialog.open) $('[data-select=' + pref + ']')?.focus();
  }
});
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-act]');
  if (!button) return;
  const [action, a, b] = button.dataset.act.split('/');
  const r = state.records.find((x) => x.uid === Number(a));
  switch (action) {
    case 'choice':
      changeField(a, b);
      render();
      $('[data-act="' + button.dataset.act + '"]').focus({ preventScroll: true });
      break;
    case 'chart':
    case 'table':
      mode = action;
      refresh();
      $('[data-act=' + action + ']')?.focus({ preventScroll: true });
      break;
    case 'reset':
      state.doc = resetInputs(state.doc, id).state;
      persist();
      render();
      $('[data-act=reset]').focus();
      break;
    case 'toast':
      $('#toast').replaceChildren();
      toastAction?.();
      break;
    case 'close':
      dismiss();
      break;
    case 'new':
      modal(
        tr('Choose a calculator', 'Elige una calculadora'),
        '<div class="stack">' + IDS.map((x) => btn('create/' + x, icon(x) + nameOf(x))).join('') + '</div>',
      );
      break;
    case 'create':
      openRecord({ type: a, fields: textsOf(emptyInputs(), a, locale), format: locale }, false);
      break;
    case 'save':
      saveForm(editing);
      break;
    case 'open':
    case 'edit':
      openRecord(r, action === 'edit');
      break;
    case 'menu':
      modal(
        html(r.name),
        '<div class="stack">' +
          btn('edit/' + a, tr('Edit scenario', 'Editar escenario')) +
          btn('copy/' + a, tr('Duplicate', 'Duplicar')) +
          btn('delete/' + a, tr('Delete', 'Eliminar'), 'danger') +
          '</div>',
      );
      break;
    case 'copy':
      state.records.unshift({ ...r, name: r.name.slice(0, 55) + tr(' (copy)', ' (copia)'), uid: Date.now() });
      dismiss();
      persist();
      search = filter = '';
      order = 'recent';
      page = 1;
      render();
      break;
    case 'delete':
    case 'bulk': {
      const ids = r
        ? [r.uid]
        : [...document.querySelectorAll('[data-uid]:checked')].map((x) => Number(x.dataset.uid));
      if (
        !confirm(tr('Delete saved scenarios?', '¿Eliminar escenarios guardados?') + ' (' + ids.length + ')')
      )
        return;
      state.records = state.records.filter((x) => !ids.includes(x.uid));
      dismiss();
      persist();
      list();
      break;
    }
    case 'prev':
    case 'next':
      page += action === 'next' ? 1 : -1;
      list();
      break;
    case 'export':
      download();
      break;
    case 'import':
      $('#upload').click();
      break;
    case 'restore':
    case 'erase':
      resetDevice(action === 'restore');
      break;
    case 'intro':
      intro();
      break;
    case 'advance':
      intro(1);
      break;
    case 'notes':
      notes();
      break;
    case 'check':
      check();
      break;
    case 'update':
      $('#toast').replaceChildren();
      update();
      break;
    case 'install':
      state.install = confirm(t('settings.install') + ' · ' + tr('Simulation', 'Simulación') + '?')
        ? 'installed'
        : 'idle';
      persist();
      render();
      if (state.install === 'installed') toast(tr('Installed in demo', 'Instalación simulada'));
      break;
    case 'review':
      review();
      break;
    case 'system':
      showcase();
      break;
    case 'browse':
      scenario = '';
      dismiss();
      visit('saved');
      break;
    case 'rationale':
      modal(
        'Design rationale',
        '<p>Adjust terms and read the monthly result side by side. The total below reveals the cost of stretching the term. The chart and table share one schedule. Saved snapshots let you return to an alternative without retyping.</p><p>A dense ledger reduced mobile legibility. A guided interview made repeated edits slower.</p>' +
          btn('review', 'Back to review'),
      );
      break;
    case 'parity':
      modal(
        'Functional parity',
        '<p>Local · five calculators, yearly schedules, bilingual validation, preferences, backup and undo, walkthrough and release history.</p><p>Simulated · install offer, offline status and version refresh. No real worker or service. Demo starts onboarded.</p><p>Added · saved scenarios, bulk deletion, filters and interactive charts. See docs/functional-parity.md for checks and limits.</p>' +
          btn('review', 'Back to review'),
      );
      break;
  }
});
window.onhashchange = () => {
  dismiss();
  if (editing?.type !== location.hash.slice(1)) editing = null;
  render();
  scrollTo(0, 0);
};
document.onkeydown = (e) => {
  if (introPage !== null && ['ArrowRight', 'ArrowLeft'].includes(e.key))
    intro(introPage + (e.key === 'ArrowRight' ? 1 : -1));
  if (e.altKey && e.key.toLowerCase() === 'r') {
    e.preventDefault();
    dismiss();
    review();
  }
};
let start;
document.addEventListener('pointercancel', () => {
  start = null;
});
document.addEventListener(
  'pointerdown',
  (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    start = e.target.closest('input,button,select,a,.scroll,.record') ? null : e;
  },
  { passive: true },
);
document.addEventListener('pointerup', (e) => {
  if (!start || start.pointerId !== e.pointerId) return;
  const dx = e.clientX - start.clientX;
  const dy = e.clientY - start.clientY;
  start = null;
  if (dialog.open && dy > 80 && dy > Math.abs(dx) && !dialog.scrollTop) return dismiss();
  if (Math.abs(dx) < 60 || 2 * Math.abs(dy) > Math.abs(dx)) return;
  const offset = dx < 0 ? 1 : -1;
  if (introPage !== null) intro(introPage + offset);
  else if (!dialog.open && id !== 'saved') {
    const next = routes[routes.indexOf(id) + offset];
    if (next) visit(next);
  }
});
window.ononline = window.onoffline = check;
state = restore();
render();
check();
if (!storageOk) toast(t('error.noStorage'));
else if (!state.onboarded) intro();
else notes(true);
