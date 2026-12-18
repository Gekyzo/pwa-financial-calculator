import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CATALOGS } from '#i18n';
import { visibleSections } from '#modules';
import { CATEGORIES, groupCalculators, IDS, CALCULATORS, shownFields } from '#calculators';

test('the calculators, in the order of the navigation', () => {
  assert.deepEqual(IDS, ['loan', 'deposit', 'savings', 'invest', 'interest', 'salary']);
  assert.deepEqual(Object.keys(CALCULATORS), IDS);
});

test('each initial value is inside its range, and a choice is one of its options', () => {
  for (const id of IDS) {
    for (const field of CALCULATORS[id].fields) {
      if (field.kind === 'choice') assert.ok(field.options.includes(field.initial), `${id}.${field.name}`);
      else assert.ok(field.initial >= field.min && field.initial <= field.max, `${id}.${field.name}`);
    }
  }
});

test('each calculator computes its initial values', () => {
  for (const id of IDS) {
    const values = Object.fromEntries(CALCULATORS[id].fields.map((field) => [field.name, field.initial]));
    const out = CALCULATORS[id].compute(values);
    assert.equal(out.error, undefined, id);
    assert.ok(out.results.length > 0, id);
    for (const { value } of out.results) assert.ok(Number.isFinite(value), id);
  }
});

test('the loan gives its payment first, and a table by year', () => {
  const out = CALCULATORS.loan.compute({ amount: 200000, rate: 3.2, years: 25 });
  assert.deepEqual(out.results[0], { key: 'payment', kind: 'money', value: 969.36 });
  assert.equal(out.table.rows.length, 25);
  assert.deepEqual(out.table.columns.map((column) => column.key), ['year', 'principal', 'interest', 'balance']);
});

test('simple interest does not ask the field that it solves', () => {
  const names = (solve) => shownFields('interest', { solve }).map((field) => field.name);
  assert.deepEqual(names('interest'), ['solve', 'principal', 'rate', 'years']);
  assert.deepEqual(names('rate'), ['solve', 'principal', 'years', 'interest']);
});

test('simple interest gives the solved value in its kind', () => {
  const base = { principal: 5000, rate: 4, years: 3, interest: 600 };
  assert.equal(CALCULATORS.interest.compute({ ...base, solve: 'rate' }).results[0].kind, 'percent');
  assert.equal(CALCULATORS.interest.compute({ ...base, solve: 'years' }).results[0].kind, 'years');
  assert.deepEqual(CALCULATORS.interest.compute({ ...base, rate: 0, solve: 'principal' }), {
    error: { key: 'error.zeroDivisor' },
  });
});

test('a calculator with no choice field asks all its fields', () => {
  assert.equal(shownFields('loan', {}).length, CALCULATORS.loan.fields.length);
});

test('each calculator belongs to one category and every category has a translated name', () => {
  for (const catalog of Object.values(CATALOGS)) {
    for (const category of CATEGORIES) assert.ok(catalog['category.' + category]);
  }
  assert.deepEqual(groupCalculators(), [
    { category: 'savings', ids: ['deposit'] },
    { category: 'investing', ids: ['savings', 'invest'] },
    { category: 'borrowing', ids: ['loan'] },
    { category: 'incomeTaxes', ids: ['salary'] },
    { category: 'financialMaths', ids: ['interest'] },
  ]);
  assert.deepEqual(groupCalculators().flatMap(group => group.ids).sort(), [...IDS].sort());
});

test('grouping skips empty categories and utility views when calculators are disabled', () => {
  assert.deepEqual(groupCalculators([...visibleSections(['deposit', 'loan', 'salary', 'interest', 'invest']), 'saved']), [
    { category: 'investing', ids: ['savings'] },
  ]);
  assert.deepEqual(groupCalculators(visibleSections(IDS)), []);
});

test('monthly deposit accrual matches the net maturity amount for every payment option', () => {
  for (const compounding of ['maturity', 'monthly', 'annual']) {
    for (const months of [1, 18, 120]) {
      const values = { amount: 10000, rate: 3, tax: 19, months, compounding };
      const { results, table } = CALCULATORS.deposit.compute(values);
      assert.equal(table.rows.length, months);
      assert.equal(table.rows.at(-1).month, months);
      assert.equal(table.rows.at(-1).balance, results[0].value);
      assert.equal(table.rows.at(-1).net, results[1].value);
      for (const row of table.rows) {
        assert.equal(row.net, row.gross - row.tax);
        assert.equal(row.balance, values.amount + row.net);
      }
    }
  }
});
