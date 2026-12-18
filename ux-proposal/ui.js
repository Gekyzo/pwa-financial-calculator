const paths = {
  loan: 'M3 10L12 3L21 10V21H15V14H9V21H3Z',
  deposit: 'M2 9L12 3L22 9ZM5 12V18M10 12V18M14 12V18M19 12V18M2 21H22',
  savings: 'M3 17L10 10L14 14L22 5M15 5H22V12',
  interest:
    'M5 19L19 5M9 7A2.5 2.5 0 1 1 4 7A2.5 2.5 0 1 1 9 7M20 17A2.5 2.5 0 1 1 15 17A2.5 2.5 0 1 1 20 17',
  salary: 'M3 7H21V21H3ZM8 7V3H16V7M3 12Q12 16 21 12M12 12V15',
  settings:
    'M10 2H14L15 5L17 6L20 5L22 9L20 11V13L22 15L20 19L17 18L15 19L14 22H10L9 19L7 18L4 19L2 15L4 13V11L2 9L4 5L7 6L9 5ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
  saved: 'M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z',
  reset: 'M4 10A8.3 8.3 0 1 1 5 17M4 4V10H10',
  chart: 'M4 20V11M11 20V4M18 20V8',
  table: 'M3 4H21V20H3ZM3 10H21M3 15H21M10 10V20',
  close: 'M6 6L18 18M6 18L18 6',
  plus: 'M5 12H19M12 5V19',
  info: 'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 11V16M12 8V8.2',
  menu: 'M5 12H5.5M12 12H12.5M19 12H19.5',
};
const icon = (key) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
const logo =
  '<svg aria-hidden="true" viewBox="0 0 36 36" class="logo"><path fill="currentColor" d="M2 17L18 7V0L2 10ZM2 27L18 17V10L2 20ZM5 35L18 27V20L2 30V35ZM21 1L34 9V16L21 8ZM21 11L34 19V26L21 18ZM21 21L34 29V36L21 28Z"/></svg>';
const $ = (s) => document.querySelector(s);
const html = (x) => String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const tr = (en, es) => (lang === 'es' ? es : en);
const btn = (act, label, cls = '', attrs = '') =>
  `<button data-act="${act}" class="${cls}" ${attrs}>${label}</button>`;
const select = (name, label, options, value) =>
  `<label class="picker"><span>${label}</span><select data-select="${name}" aria-label="${label}">${Object.entries(
    options,
  )
    .map(([v, s]) => `<option value="${v}" ${v === value ? 'selected' : ''}>${s}</option>`)
    .join('')}</select></label>`;
const moneyText = (n) => formatMoney(n, locale);
const display = ({ kind, value }) =>
  kind === 'money'
    ? moneyText(value)
    : kind === 'percent'
      ? formatPercent(value, locale)
      : formatNumber(value, locale);
const nameOf = (key) => (key === 'saved' ? tr('Saved', 'Guardados') : t('nav.' + key));
const titleOf = (key) =>
  ({
    loan: tr('Loan calculator', 'Calculadora de préstamos'),
    savings: tr('Savings calculator', 'Calculadora de ahorro'),
    salary: tr('Net salary calculator', 'Calculadora de sueldo neto'),
    deposit: tr('Term deposit calculator', 'Calculadora de depósitos'),
    interest: tr('Simple interest calculator', 'Calculadora de interés simple'),
  })[key] || nameOf(key);
const routeLink = (key) =>
  `<a href="#${key}" aria-label="${nameOf(key)}" ${id === key ? 'aria-current="page"' : ''}>${icon(key)}<span>${nameOf(key)}</span></a>`;

function shell() {
  $('header').innerHTML = `<div class="top"><a class="brand" href="#${routes[0]}">${logo}Compound</a>
    <nav aria-label="${t('nav.label')}">${routes
      .filter((x) => IDS.includes(x))
      .map(routeLink)
      .join('')}</nav>
    <div class="utilities">${routeLink('saved')}${routeLink('settings')}</div></div>
    <div class="compact">${select('route', tr('Calculator', 'Calculadora'), Object.fromEntries([...routes, 'saved'].map((x) => [x, nameOf(x)])), id)}</div>`;
  $('footer').innerHTML =
    `<span>${tr('Compound · Stored on this device', 'Compound · Guardado en este dispositivo')}</span>${btn('review', 'Prototype review', 'quiet')}`;
}

function fieldView(f, texts, choices) {
  const { name, kind, options } = f;
  let label = t('field.' + (f.label || name)).split(' (')[0];
  if (kind === 'choice')
    return `<fieldset><legend>${label}</legend><div class="seg">${options.map((x) => btn('choice/' + name + '/' + x, t('choice.' + name + '.' + x), '', `aria-pressed="${choices[name] === x}"`)).join('')}</div>
    ${f.explained ? '<p>' + t('about.' + name + '.' + choices[name]) + '</p>' : ''}</fieldset>`;
  if (name === 'amount' && id === 'loan') label = tr('Loan amount', 'Importe del préstamo');
  if (name === 'rate') label = tr('Annual interest rate', 'Tipo de interés anual');
  if (name === 'years' && id === 'loan') label = tr('Loan term', 'Plazo del préstamo');
  const unit = { years: tr('years', 'años'), months: tr('months', 'meses'), money: '€', percent: '%' }[kind];
  const range = {
    amount: [1000, 500000, 1000],
    rate: [0, 10, 0.1],
    years: [1, f.max, 1],
    initial: [0, 50000, 500],
    monthly: [0, 2000, 10],
    months: [1, 120, 1],
  }[name];
  return `<div class="field"><label for="${name}">${label}</label>
    <div class="box"><input id="${name}" data-number="${name}" inputmode="decimal" maxlength="40" aria-describedby="err-${name} unit-${name}" value="${html(texts[name])}"><span id="unit-${name}">${unit}</span></div>
    <small role="alert" id="err-${name}"></small>
    ${range && id !== 'interest' ? `<input type="range" aria-label="${label} (${unit})" data-range="${name}" min="${range[0]}" max="${range[1]}" step="${range[2]}">` : ''}</div>`;
}

function calculator() {
  const texts = textsOf(state.doc, id, locale);
  const choices = choicesOf(id, texts);
  const heading = tr('Loan details', 'Datos del préstamo');
  return `<div class="heading"><h1>${titleOf(id)}</h1>${btn('save', icon('saved') + (editing ? tr('Save changes', 'Guardar cambios') : tr('Save scenario', 'Guardar escenario')), 'primary')}</div>
    <div class="grid"><section class="panel form"><div class="row"><h2>${id === 'loan' ? heading : tr('Your inputs', 'Datos')}</h2>${btn('reset', icon('reset') + tr('Reset', 'Restablecer'), 'quiet')}</div>
    ${shownFields(id, choices)
      .map((f) => fieldView(f, texts, choices))
      .join('')}</section>
    <div id="output" aria-live="polite"></div></div><div id="schedule"></div>`;
}

function resultsView(out, values) {
  const [main, ...rest] = out.results;
  let breakdown = '';
  if (id === 'loan' || id === 'savings') {
    const isLoan = id === 'loan';
    const a = isLoan ? values.amount : rest[0].value;
    const b = rest[isLoan ? 0 : 1].value;
    const ratio = a + b ? (100 * a) / (a + b) : 0;
    const line = (label, value, cls) =>
      `<div class="row ${cls}"><span>${label}</span><strong>${moneyText(value)}</strong></div>`;
    breakdown = `<h2>${isLoan ? tr('Payment breakdown', 'Desglose del pago') : tr('Savings breakdown', 'Desglose del ahorro')}</h2>
      <div class="bar" style="--ratio:${ratio}%;${!a && !b ? 'background:var(--line)' : ''}"></div>
      ${line(isLoan ? tr('Principal', 'Capital') : t('result.contributed'), a, 'first')}
      ${line(t(isLoan ? 'result.totalInterest' : 'result.interest'), b, 'second')}
      ${line(isLoan ? t('result.totalPaid') : tr('Final balance', 'Saldo final'), isLoan ? rest[1].value : main.value, 'total')}`;
  } else if (rest.length) {
    breakdown =
      `<h2>${tr('Breakdown', 'Desglose')}</h2>` +
      rest
        .filter((x) => x.second === undefined)
        .map(
          (x) => `<div class="row"><span>${t('result.' + x.key)}</span><strong>${display(x)}</strong></div>`,
        )
        .join('');
    if (rest.some((x) => x.second !== undefined))
      breakdown += `<div class="scroll"><table><thead><tr><th>${nameOf(id)}</th><th>A</th><th>B</th></tr></thead><tbody>${rest
        .filter((x) => x.second !== undefined)
        .map(
          (x) =>
            `<tr><th>${t('result.' + x.key)}</th><td>${display(x)}</td><td>${display({ ...x, value: x.second })}</td></tr>`,
        )
        .join('')}</tbody></table></div>`;
  } else
    breakdown =
      '<h2>' +
      tr('Simple interest', 'Interés simple') +
      '</h2><p>' +
      tr('Interest = Principal × Annual rate × Years', 'Interés = Capital × Tipo anual × Años') +
      '</p>';
  return `<section class="hero ${id}"><h2>${t('result.' + main.key)}</h2><b>${display(main)}</b></section><section class="panel breakdown">${breakdown}</section>`;
}

function scheduleView({ columns, rows }, values) {
  const title =
    id === 'loan'
      ? tr('Amortization schedule', 'Cuadro de amortización')
      : tr('Savings growth', 'Evolución del ahorro');
  const label = (key) => t('column.' + id + '.' + key);
  const tabs = ['chart', 'table']
    .map((key) =>
      btn(
        key,
        icon(key) + (key === 'chart' ? tr('Chart', 'Gráfico') : tr('Table', 'Tabla')),
        '',
        `aria-pressed="${mode === key}"`,
      ),
    )
    .join('');
  const table = () =>
    `<div class="scroll" tabindex="0"><table><thead><tr>${columns.map((c) => '<th>' + label(c.key) + '</th>').join('')}</tr></thead><tbody>${rows.map((r) => '<tr>' + columns.map((c) => '<td>' + display({ ...c, value: r[c.key] }) + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
  function chart() {
    const points = [values.amount ?? values.initial, ...rows.map((r) => r.balance)];
    const peak = Math.max(1, ...points);
    const x = (i) => (i * 100) / rows.length;
    const y = (n) => 100 - (n * 100) / peak;
    const path = points.map((n, i) => x(i) * 10 + ',' + y(n) * 2).join(' ');
    return `<div class="first legend">${id === 'loan' ? tr('Remaining balance', 'Capital pendiente') : label('balance')}</div>
      <div class="plot">${[0, 1, 2, 3, 4].map((i) => `<div class="axis" style="top:${i * 25}%"><span>${new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 2 }).format(peak * (1 - i / 4))} €</span></div>`).join('')}
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
      <polygon points="0,200 ${path} 1000,200" fill="url(#wash)"/><polyline points="${path}" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" fill="none"/></svg>
      ${points.map((n, i) => `<div class="point" style="left:${x(i)}%;top:${y(n)}%;--shift:${-x(i)}%"><span>${label('year')} ${i} · ${moneyText(n)}</span></div>${(i % Math.ceil(rows.length / 5) === 0 && rows.length - i >= rows.length / 10) || i === rows.length ? '<small style="left:' + x(i) + '%">' + i + '</small>' : ''}`).join('')}</div>`;
  }
  return `<section class="panel schedule"><div class="row"><h2>${title}</h2><div class="seg">${tabs}</div></div>${mode === 'chart' ? chart() : table()}</section>`;
}
