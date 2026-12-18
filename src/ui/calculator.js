import { IDS, CALCULATORS, shownFields } from '#calculators';
import { termOptions, switchTermUnit, textsOf, choicesOf, validate, setInput, resetInputs } from '#inputs';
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
  const term = termOptions(f, texts);
  const unit = term ? t('workspace.' + term.unit) : { money: '€', percent: '%' }[kind];
  const suffix = term
    ? `<select id="unit-${name}" data-term-unit aria-label="${t('workspace.termUnit')}">${['months', 'years']
        .map((key) => `<option value="${key}" ${key === term.unit ? 'selected' : ''}>${t('workspace.' + key)}</option>`)
        .join('')}</select>`
    : `<span id="unit-${name}">${unit}</span>`;
  const range = term ? [term.min, term.max, 1] : {
    amount: [1000, 500000, 1000],
    rate: [0, 10, 0.1],
    savingRate: [0, 10, 0.1],
    investingRate: [0, 15, 0.1],
    initial: [0, 50000, 500],
    monthly: [0, 2000, 10],
  }[name];
  return `<div class="amount-field"><label for="value-${name}">${label}</label>
    <div class="box"><input id="value-${name}" data-number="${name}" inputmode="decimal" maxlength="40" aria-describedby="err-${name} unit-${name}" value="${html(texts[name])}">${suffix}</div>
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
      ${line(t(isLoan ? 'result.totalInterest' : 'result.grossGain'), b, 'second')}
      ${isLoan ? line(t('result.totalPaid'), rest[1].value, 'total') :
        line(t('result.gainTaxDue'), rest[2].value, '') + line(t('result.netGain'), rest[3].value, 'total')}`;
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
      breakdown += `<div class="scroll"><table><thead><tr><th>${nameOf(id)}</th><th>${id === 'invest' ? t('column.invest.cash') : 'A'}</th><th>${id === 'invest' ? t('column.invest.invested') : 'B'}</th></tr></thead><tbody>${rest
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
  if (id === 'savings' || id === 'invest') breakdown += `<p class="assumptions">${t('workspace.withdrawal')}</p>`;
  if (id === 'invest') breakdown += `<p class="assumptions">${t('workspace.investAssumptions')}</p>`;
  return `<div class="result-strip"><section class="hero ${id}"><h2>${t('result.' + main.key)}</h2><b>${display(main)}</b></section></div><section class="panel breakdown">${breakdown}</section>`;
}

function scheduleView({ columns, rows }, values) {
  const title = t({ loan: 'workspace.amortizationSchedule', deposit: 'workspace.depositGrowth', savings: 'workspace.savingsGrowth', invest: 'workspace.balances' }[id]);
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
    const isLoan = id === 'loan';
    const compare = id === 'invest';
    const isDeposit = id === 'deposit';
    const series = (key, initial = 0) => [initial, ...rows.map((row) => row[key])];
    const points = isDeposit ? Array(rows.length + 1).fill(values.amount) : series(isLoan ? 'repaid' : 'contributed', values.initial ?? 0);
    const remaining = isLoan ? series('balance', values.amount) : [];
    const principal = t(isLoan ? 'workspace.principalRepaid' : isDeposit ? 'workspace.principal' : 'result.contributed');
    const plots = compare ? [
      { title: t('result.cash'), total: series('cash'), gain: series('cashInterest'), name: t('workspace.cumulativeInterest') },
      { title: t('result.invested'), total: series('invested'), gain: series('investmentGain'), name: t('workspace.investmentGain') },
    ] : isDeposit ? [{
      title: label('balance'), total: series('balance', values.amount), gain: series('net'), name: label('net'),
    }] : [{
      title: isLoan ? t('result.totalPaid') : label('balance'),
      total: isLoan ? series('totalPaid') : series('balance', values.initial),
      gain: series(isLoan ? 'interestPaid' : 'cumulativeInterest'),
      name: t(isLoan ? 'workspace.interestPaid' : 'workspace.cumulativeInterest'),
    }];
    const peak = Math.max(1, ...points, ...remaining, ...plots.flatMap((plot) => plot.total));
    const x = (i) => (i * 100) / rows.length;
    const y = (n) => 100 - (n * 100) / peak;
    const coordinates = (series) => series.map((n, i) => x(i) * 10 + ',' + y(n) * 2);
    const base = coordinates(points);
    const path = base.join(' ');
    const reversePath = base.reverse().join(' ');
    const format = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 2 });
    const grid = [0, 1, 2, 3, 4].map((i) =>
      `<div class="axis" style="top:${i * 25}%"><span>${format.format(peak * (1 - i / 4))} €</span></div>`,
    ).join('');
    const line = (coords, color, dash = 'none') =>
      `<polyline points="${coords}" stroke="${color}" stroke-width="3" stroke-dasharray="${dash}" vector-effect="non-scaling-stroke" fill="none"/>`;
    return plots.map(({ title, total, gain, name }) => {
      const upper = coordinates(total).join(' ');
      const tooltip = (i) => {
        const amounts = [[principal, points[i]], [name, gain[i]], [title, total[i]]];
        if (compare) amounts.push([label('difference'), rows[i - 1]?.difference ?? 0]);
        if (isLoan) amounts.push([t('workspace.remainingBalance'), remaining[i]]);
        return [label(columns[0].key) + ' ' + i, ...amounts.map(([key, n]) => key + ' · ' + moneyText(n))].join('<br>');
      };
      const markers = points.map((n, i) => {
        const point = (value, cls = '') =>
          `<div class="point ${cls}" style="left:${x(i)}%;top:${y(value)}%;--shift:${-x(i)}%"><span>${tooltip(i)}</span></div>`;
        const tick = i === rows.length || (i % Math.ceil(rows.length / 5) === 0 && rows.length - i >= rows.length / 10);
        if (isDeposit && !tick && i % Math.ceil(rows.length / 12) !== 0) return '';
        return point(n) + (total[i] > n ? point(total[i], 'secondary') : '') +
          (isLoan ? point(remaining[i], 'remaining') : '') + (tick ? `<small style="left:${x(i)}%">${i}</small>` : '');
      }).join('');
      return `${compare ? `<h3 class="row"><span>${title}</span><span>${moneyText(total.at(-1))}</span></h3>` : ''}
        <div class="legend">${principal}</div><div class="legend secondary">${name}</div>
        ${isLoan ? `<div class="legend remaining">${t('workspace.remainingBalance')}</div>` : ''}
        <div class="plot">${grid}
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="0,200 ${path} 1000,200" fill="currentColor" fill-opacity=".26"/>
            <polygon points="${upper} ${reversePath}" fill="var(--gold)" fill-opacity=".55"/>
            ${line(path, 'currentColor')}
            ${total.some((value, i) => value > points[i]) ? line(upper, 'var(--gold)') : ''}
            ${isLoan ? line(coordinates(remaining).join(' '), 'var(--sub)', '7 4') : ''}
          </svg>${markers}
        </div>`;
    }).join('');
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
  document.addEventListener('change', ({ target }) => {
    if (!target.matches('[data-term-unit]')) return;
    if (!commit(switchTermUnit(state, id, target.value, locale))) showToast(t('error.notSaved'));
    $('[data-term-unit]')?.focus();
  });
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
