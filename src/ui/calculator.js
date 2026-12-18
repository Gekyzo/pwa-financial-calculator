import { IDS, CALCULATORS, shownFields } from '#calculators';
import { textsOf, choicesOf, validate, setInput, resetInputs } from '#inputs';
import { formatInput, parseNumber } from '#number';
import { state, t, format as locale, ui, commit, showToast, apply, render } from '#ui/context';
import { glyph as icon, btn, display, html, nameOf, titleOf, moneyText } from '#ui/controls';
import { isEditing, renderSaved, saveForm } from '#ui/saved';

const $ = (selector) => document.querySelector(selector);
let mode = 'chart';
let id;
function fieldView(f, texts, choices) {
  const { name, kind, options } = f;
  let label = t('field.' + (f.label || name)).split(' (')[0];
  if (kind === 'choice')
    return `<fieldset><legend>${label}</legend><div class="choices">${options.map((x) => btn('choice/' + name + '/' + x, t('choice.' + name + '.' + x), '', `aria-pressed="${choices[name] === x}"`)).join('')}</div>
    ${f.explained ? '<p>' + t('about.' + name + '.' + choices[name]) + '</p>' : ''}</fieldset>`;
  if (name === 'amount' && id === 'loan') label = t('workspace.loanAmount');
  if (name === 'rate') label = t('workspace.annualInterestRate');
  if (name === 'years' && id === 'loan') label = t('workspace.loanTerm');
  const unit = { years: t('workspace.years'), months: t('workspace.months'), money: '€', percent: '%' }[kind];
  const range = {
    amount: [1000, 500000, 1000],
    rate: [0, 10, 0.1],
    years: [1, f.max, 1],
    initial: [0, 50000, 500],
    monthly: [0, 2000, 10],
    months: [1, 120, 1],
  }[name];
  return `<div class="amount-field"><label for="value-${name}">${label}</label>
    <div class="box"><input id="value-${name}" data-number="${name}" inputmode="decimal" maxlength="40" aria-describedby="err-${name} unit-${name}" value="${html(texts[name])}"><span id="unit-${name}">${unit}</span></div>
    <small role="alert" id="err-${name}"></small>
    ${range && id !== 'interest' ? `<input type="range" aria-label="${label} (${unit})" data-range="${name}" min="${range[0]}" max="${range[1]}" step="${range[2]}">` : ''}</div>`;
}

function calculator() {
  const texts = textsOf(state, id, locale);
  const choices = choicesOf(id, texts);
  const heading = t('workspace.loanDetails');
  return `<div class="heading"><h1>${titleOf(id)}</h1>${btn('save', icon('saved') + (isEditing() ? t('workspace.saveChanges') : t('workspace.saveScenario')), 'primary')}</div>
    <div class="grid"><section class="panel form"><div class="row"><h2>${id === 'loan' ? heading : t('workspace.yourInputs')}</h2>${btn('reset', icon('reset') + t('workspace.reset'), 'quiet')}</div>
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
    breakdown = `<h2>${isLoan ? t('workspace.paymentBreakdown') : t('workspace.savingsBreakdown')}</h2>
      <div class="bar" style="--ratio:${ratio}%;${!a && !b ? 'background:var(--line)' : ''}"></div>
      ${line(isLoan ? t('workspace.principal') : t('result.contributed'), a, 'first')}
      ${line(t(isLoan ? 'result.totalInterest' : 'result.interest'), b, 'second')}
      ${line(isLoan ? t('result.totalPaid') : t('workspace.finalBalance'), isLoan ? rest[1].value : main.value, 'total')}`;
  } else if (rest.length) {
    breakdown =
      `<h2>${t('workspace.breakdown')}</h2>` +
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
      t('workspace.simpleInterest') +
      '</h2><p>' +
      t('workspace.interestPrincipalAnnualRateYears') +
      '</p>';
  return `<section class="hero ${id}"><h2>${t('result.' + main.key)}</h2><b>${display(main)}</b></section><section class="panel breakdown">${breakdown}</section>`;
}

function scheduleView({ columns, rows }, values) {
  const title = id === 'loan' ? t('workspace.amortizationSchedule') : t('workspace.savingsGrowth');
  const label = (key) => t('column.' + id + '.' + key);
  const tabs = ['chart', 'table']
    .map((key) =>
      btn(
        key,
        icon(key) + (key === 'chart' ? t('workspace.chart') : t('workspace.table')),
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
    return `<div class="first legend">${id === 'loan' ? t('workspace.remainingBalance') : label('balance')}</div>
      <div class="plot">${[0, 1, 2, 3, 4].map((i) => `<div class="axis" style="top:${i * 25}%"><span>${new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 2 }).format(peak * (1 - i / 4))} €</span></div>`).join('')}
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/></linearGradient></defs>
      <polygon points="0,200 ${path} 1000,200" fill="url(#wash)"/><polyline points="${path}" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" fill="none"/></svg>
      ${points.map((n, i) => `<div class="point" style="left:${x(i)}%;top:${y(n)}%;--shift:${-x(i)}%"><span>${label('year')} ${i} · ${moneyText(n)}</span></div>${(i % Math.ceil(rows.length / 5) === 0 && rows.length - i >= rows.length / 10) || i === rows.length ? '<small style="left:' + x(i) + '%">' + i + '</small>' : ''}`).join('')}</div>`;
  }
  return `<section class="panel schedule"><div class="row"><h2>${title}</h2><div class="choices">${tabs}</div></div>${mode === 'chart' ? chart() : table()}</section>`;
}
function refresh() {
  const texts = textsOf(state, id, locale);
  const { values, errors } = validate(id, texts, locale);
  const out = errors ? { errors } : CALCULATORS[id].compute(values);
  for (const input of document.querySelectorAll('[data-number]')) {
    const field = input.dataset.number;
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
      $('#output').innerHTML = '<div class="panel">' + t('workspace.checkYourInputs') + '</div>';
    return;
  }
  $('#output').innerHTML = out.error
    ? '<div class="panel error">' + t(out.error.key) + '</div>'
    : resultsView(out, values);
  $('#schedule').innerHTML = out.table ? scheduleView(out.table, values) : '';
  const amount = $('.hero b');
  if (amount && amount.textContent.length > 10) amount.style.fontSize = 'clamp(23px,3vw,36px)';
}

function changeField(field, value) {
  const next = setInput(state, id, field, value);
  if (!commit(next.state, false)) showToast(t('error.notSaved'));
}

export function renderCalculators() {
  id = ui.view;
  for (const key of IDS) {
    const section = $('#' + key);
    section.hidden = key !== id;
    if (section.hidden) section.replaceChildren();
    else {
      section.innerHTML = calculator();
      refresh();
    }
  }
  renderSaved();
}

export function bind() {
  document.addEventListener('input', ({ target: el }) => {
    if (el.dataset.number || el.dataset.range) {
      const field = el.dataset.range || el.dataset.number;
      if (el.dataset.range) $('#value-' + field).value = formatInput(Number(el.value), locale);
      changeField(field, $('#value-' + field).value);
      refresh();
    }
  });
  document.addEventListener('focusout', ({ target: el }) => {
    if (!el.dataset.number) return;
    const { value, error } = parseNumber(el.value, locale);
    if (!error && el.isConnected && formatInput(value, locale) !== el.value) {
      el.value = formatInput(value, locale);
      changeField(el.dataset.number, el.value);
      refresh();
    }
  });
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-act]');
    if (!button) return;
    const [action, a, b] = button.dataset.act.split('/');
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
        apply(resetInputs(state, id));
        $('[data-act=reset]').focus();
        break;
      case 'save':
        saveForm();
        break;
    }
  });
}
