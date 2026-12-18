import { test } from 'node:test';
import assert from 'node:assert/strict';
import { APP_SLUG } from '#config';
import { switchTermUnit, INPUTS_KEY, MAX_TEXT, emptyInputs, textsOf, setInput, resetInputs, choicesOf, validate, calculate, alignInputs, normalizeInputs } from '#inputs';

test('the key of the inputs has the slug', () => {
  assert.equal(INPUTS_KEY, `${APP_SLUG}.inputs`);
});

test('a field with no text shows its initial value in the chosen format', () => {
  assert.deepEqual(textsOf(emptyInputs(), 'loan', 'es-ES'), { amount: '200.000', rate: '3,2', years: '25' });
  assert.deepEqual(textsOf(emptyInputs(), 'loan', 'en-GB'), { amount: '200,000', rate: '3.2', years: '25' });
  assert.equal(textsOf(emptyInputs(), 'deposit', 'es-ES').compounding, 'maturity');
});

test('a typed text is kept as typed, and the input state is unchanged', () => {
  const state = emptyInputs();
  const { state: next, error } = setInput(state, 'loan', 'rate', '4,1');
  assert.equal(error, undefined);
  assert.equal(textsOf(next, 'loan', 'en-GB').rate, '4,1');
  assert.equal(textsOf(next, 'loan', 'en-GB').amount, '200,000');
  assert.deepEqual(state, emptyInputs());
});

test('a text that is not valid is kept too, so a reload shows it', () => {
  const { state } = setInput(emptyInputs(), 'loan', 'amount', '12a');
  assert.equal(state.inputs.loan.amount, '12a');
});

test('a text is cut at the maximum length', () => {
  const { state } = setInput(emptyInputs(), 'loan', 'amount', '1'.repeat(MAX_TEXT + 5));
  assert.equal(state.inputs.loan.amount.length, MAX_TEXT);
});

test('an unknown calculator or field is an error and nothing changes', () => {
  const state = emptyInputs();
  assert.deepEqual(setInput(state, 'loan', 'colour', '1'), { state, error: { key: 'error.fieldMissing' } });
  assert.deepEqual(setInput(state, 'lottery', 'amount', '1'), { state, error: { key: 'error.fieldMissing' } });
  assert.deepEqual(resetInputs(state, 'lottery'), { state, error: { key: 'error.fieldMissing' } });
});

test('a reset goes back to the initial values of one calculator only', () => {
  let { state } = setInput(emptyInputs(), 'loan', 'rate', '5');
  ({ state } = setInput(state, 'savings', 'rate', '6'));
  const { state: next } = resetInputs(state, 'loan');
  assert.deepEqual(next.inputs, { savings: { rate: '6' } });
});

test('validate gives the values of valid texts', () => {
  assert.deepEqual(validate('loan', { amount: '200.000', rate: '3,2', years: '25' }, 'es-ES'), {
    values: { amount: 200000, rate: 3.2, years: 25 },
  });
});

test('validate gives an error for each field that is not valid', () => {
  assert.deepEqual(validate('loan', { amount: '', rate: 'x', years: '25,1' }, 'es-ES'), {
    errors: {
      amount: { key: 'error.required' },
      rate: { key: 'error.notNumber' },
      years: { key: 'error.wholeMonths' },
    },
  });
});

test('a value out of its range is an error with the range', () => {
  assert.deepEqual(validate('loan', { amount: '0', rate: '3', years: '51' }, 'es-ES').errors, {
    amount: { key: 'error.outOfRange', params: { min: 0.01, max: 1e9 } },
    years: { key: 'error.outOfRange', params: { min: 0.083333, max: 50 } },
  });
  assert.deepEqual(validate('loan', { amount: '1000', rate: '-1', years: '5' }, 'es-ES').errors, {
    rate: { key: 'error.outOfRange', params: { min: 0, max: 100 } },
  });
});

test('choicesOf gives only the choice fields, whatever the numbers are', () => {
  assert.deepEqual(choicesOf('loan', { amount: '1', rate: 'x', years: '' }), {});
  assert.deepEqual(choicesOf('interest', { solve: 'rate', principal: 'x' }), { solve: 'rate' });
  assert.deepEqual(choicesOf('deposit', { compounding: 'weekly' }), { compounding: 'maturity' });
});

test('an unknown choice is the first option', () => {
  const texts = { amount: '1000', rate: '3', months: '12', compounding: 'weekly', tax: '19' };
  assert.equal(validate('deposit', texts, 'es-ES').values.compounding, 'maturity');
});

test('a field that simple interest solves is not checked', () => {
  const texts = { solve: 'interest', principal: '5000', rate: '4', years: '3', interest: 'x' };
  assert.deepEqual(validate('interest', texts, 'es-ES'), { values: { solve: 'interest', principal: 5000, rate: 4, years: 3 } });
});

test('calculate gives the results, the errors, or the error of the values', () => {
  assert.equal(calculate('loan', { amount: '200.000', rate: '3,2', years: '25' }, 'es-ES').results[0].value, 969.36);
  assert.deepEqual(Object.keys(calculate('loan', { amount: '', rate: '3', years: '5' }, 'es-ES').errors), ['amount']);
  const zero = { solve: 'principal', principal: '', rate: '0', years: '3', interest: '600' };
  assert.deepEqual(calculate('interest', zero, 'es-ES'), { error: { key: 'error.zeroDivisor' } });
});

test('normalize keeps the texts of known fields and drops the rest', () => {
  const data = {
    version: 1,
    inputs: { loan: { rate: '4', colour: 'red', amount: 5 }, lottery: { amount: '1' }, deposit: null },
    extra: true,
  };
  assert.deepEqual(normalizeInputs(data), { version: 1, inputs: { loan: { rate: '4' } } });
});

test('normalize refuses a doc that is not version 1 of the inputs', () => {
  for (const data of [null, 'x', [], {}, { version: 2, inputs: {} }, { version: 1 }, { version: 1, inputs: [] }]) {
    assert.equal(normalizeInputs(data), null);
  }
});

test('a grouping error of a field is its error', () => {
  assert.deepEqual(validate('loan', { amount: '200000', rate: '3.2', years: '25' }, 'es-ES').errors, {
    rate: { key: 'error.badGrouping', params: { group: '.', decimal: ',' } },
  });
});

test('align writes the valid texts again in the new format and keeps the others', () => {
  let { state } = setInput(emptyInputs(), 'loan', 'amount', '150.000,5');
  ({ state } = setInput(state, 'loan', 'rate', '3.2'));
  ({ state } = setInput(state, 'deposit', 'compounding', 'monthly'));
  state = { ...state, format: 'es-ES' };
  const next = alignInputs(state, 'en-US');
  assert.equal(next.format, 'en-US');
  assert.deepEqual(next.inputs, { loan: { amount: '150,000.5', rate: '3.2' }, deposit: { compounding: 'monthly' } });
  assert.equal(state.inputs.loan.amount, '150.000,5');
});

test('align of a doc in the same format changes nothing', () => {
  const state = { ...setInput(emptyInputs(), 'loan', 'amount', '1.000').state, format: 'es-ES' };
  assert.equal(alignInputs(state, 'es-ES'), state);
});

test('a doc with no format is taken to be in the current one', () => {
  const { state } = setInput(emptyInputs(), 'loan', 'amount', '1.000');
  const next = alignInputs(state, 'es-ES');
  assert.deepEqual(next, { ...state, format: 'es-ES' });
});

test('normalize keeps a known format and drops another', () => {
  assert.equal(normalizeInputs({ version: 1, format: 'es-ES', inputs: {} }).format, 'es-ES');
  assert.equal('format' in normalizeInputs({ version: 1, format: 'xx', inputs: {} }), false);
});

test('normalize of an empty doc is an empty doc', () => {
  assert.deepEqual(normalizeInputs(emptyInputs()), emptyInputs());
});

test('salary comparison validates B only when enabled', () => {
  const texts = { gross: '30.000', secondGross: '', payments: '12' };
  const single = calculate('salary', texts, 'es-ES');
  assert.equal(single.results[0].value, 1927);
  assert.equal(single.results[0].second, undefined);
  const comparison = calculate('salary', { ...texts, salaryMode: 'compare' }, 'es-ES');
  assert.equal(comparison.errors.secondGross.key, 'error.required');
});

test('salary comparison subtracts A from B and shows both payrolls', () => {
  const compare = (secondGross, payments) => {
    const texts = { salaryMode: 'compare', gross: '30.000', secondGross, payments };
    const { results } = calculate('salary', texts, 'es-ES');
    return Object.fromEntries(results.map((item) => [item.key, item]));
  };
  const lower = compare('18.000', '14');
  assert.equal(lower.monthlyNet.value, 1628.50);
  assert.equal(lower.monthlyNet.second, 1123.03);
  assert.equal(lower.monthlyChange.value, -505.47);
  assert.equal(lower.annualChange.value, -7206.60);
  assert.equal(lower.extraChange.value, -570.47);
  assert.equal(lower.irpfRate.second, 5.07);
  const equal = compare('30.000', '12');
  assert.equal(equal.monthlyChange.value, 0);
  assert.equal(equal.extraChange, undefined);
  assert.equal(equal.extraNet, undefined);
  assert.ok(compare('35.000', '12').annualChange.value > 0);
});

test('switching term units preserves each calculation and survives storage', () => {
  for (const id of ['loan', 'deposit', 'savings', 'invest', 'interest']) {
    const unit = id === 'deposit' ? 'years' : 'months';
    const original = textsOf(emptyInputs(), id, 'es-ES');
    const changed = switchTermUnit(emptyInputs(), id, unit, 'es-ES');
    const texts = textsOf(normalizeInputs(changed), id, 'es-ES');
    assert.equal(texts.termUnit, unit);
    assert.deepEqual(calculate(id, texts, 'es-ES'), calculate(id, original, 'es-ES'));
    assert.deepEqual(textsOf(resetInputs(changed, id).state, id, 'es-ES'), original);
  }
});

test('one month survives repeating decimal years and locale changes', () => {
  const state = setInput(emptyInputs(), 'deposit', 'months', '1').state;
  const years = switchTermUnit(alignInputs(state, 'es-ES'), 'deposit', 'years', 'es-ES');
  assert.equal(years.inputs.deposit.months, '0,083333');
  const converted = alignInputs(years, 'en-GB');
  assert.equal(validate('deposit', textsOf(converted, 'deposit', 'en-GB'), 'en-GB').values.months, 1);
  assert.equal(switchTermUnit(converted, 'deposit', 'months', 'en-GB').inputs.deposit.months, '1');
});

test('month terms allow partial final years and enforce the original maximum', () => {
  const loan = { amount: '1800', rate: '0', years: '18', termUnit: 'months' };
  const out = calculate('loan', loan, 'en-GB');
  assert.equal(out.results[0].value, 100);
  assert.equal(out.table.rows.length, 2);
  assert.equal(out.table.rows[1].balance, 0);
  for (const years of ['0', '1.5', '601']) {
    assert.ok(validate('loan', { ...loan, years }, 'en-GB').errors.years);
  }
});

test('older compound scenarios use the default gain tax and allow overrides', () => {
  const fields = { initial: '1000', monthly: '0', rate: '12', years: '1', termUnit: 'months' };
  const run = (extra) => calculate('savings', { ...fields, ...extra }, 'en');
  assert.equal(run().results[0].value, 1008.1);
  assert.equal(run({ gainTax: '0' }).results[0].value, 1010);
  assert.ok(run({ gainTax: '101' }).errors.gainTax);
});

test('compare net gains without reducing gross investment growth', () => {
  const fields = { monthly: '100', savingRate: '12', investingRate: '0', years: '2', termUnit: 'months', gainTax: '20' };
  const out = calculate('invest', fields, 'en');
  assert.equal(out.results[0].value, -0.8);
  assert.equal(out.results.at(-1).value, 200.8);
  assert.equal(out.results.at(-1).second, 200);
  assert.equal(out.table.rows[0].difference, -1);
});
