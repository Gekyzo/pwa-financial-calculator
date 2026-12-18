import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeScenarios, saveScenario, removeScenarios, scenarioFields, scenarioPage } from '#scenarios';
import { calculate } from '#inputs';

const loan = {
  uid: 1,
  type: 'loan',
  name: 'Casa',
  format: 'es-ES',
  fields: { amount: '200.000', years: '25', rate: '3,2' },
};
const savings = {
  uid: 2,
  type: 'savings',
  name: 'Ahorro',
  format: 'en-US',
  fields: { initial: '0', monthly: '0', years: '60', rate: '0' },
};

test('a scenario in a different format keeps the original payment and fields', () => {
  const fields = scenarioFields(loan, 'en-US');
  assert.equal(fields.amount, '200,000');
  assert.equal(calculate('loan', fields, 'en-US').results[0].value, 969.36);
  assert.equal(loan.fields.rate, '3,2');
});

test('invalid saved data cannot break the library', () => {
  assert.deepEqual(normalizeScenarios([loan, savings]), [loan, savings]);
  for (const records of [
    {},
    [null],
    [loan, loan],
    ...[
      { uid: 'x' },
      { fields: {} },
      { type: 'unknown' },
      { name: '  ' },
      { format: 'de' },
      { fields: { ...loan.fields, years: '0' } },
    ].map((patch) => [{ ...loan, ...patch }]),
  ])
    assert.equal(normalizeScenarios(records), null);
});

test('saving, copying, editing and bulk deletion preserve previous snapshots', () => {
  const records = saveScenario([loan], savings);
  const copy = saveScenario(records, { ...loan, uid: 3 });
  const changed = saveScenario(copy, { ...loan, name: 'Home' });
  assert.equal(changed.length, 3);
  assert.equal(changed[0].name, 'Home');
  assert.equal(records[1].name, 'Casa');
  assert.deepEqual(removeScenarios(changed, [1, 3]), [savings]);
});

test('filter, case-insensitive search, sort, empty and out-of-range pages', () => {
  const options = { filter: '', search: '', order: 'name', lang: 'es', page: 1 };
  const rows = [...Array.from({ length: 7 }, (_, i) => ({ ...loan, uid: i + 3 })), savings];
  assert.equal(scenarioPage(rows, options).rows[0].uid, 2);
  assert.equal(scenarioPage(rows, { ...options, page: 4 }).rows.length, 2);
  assert.equal(scenarioPage(rows, { ...options, search: ' CASA ' }).total, 7);
  assert.equal(scenarioPage(rows, { ...options, filter: 'savings' }).total, 1);
  assert.equal(scenarioPage(rows, { ...options, search: 'Nothing' }).total, 0);
});
