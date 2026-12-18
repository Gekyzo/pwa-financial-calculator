import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareSavings, savings, withdrawal } from '#savings';

const near = (actual, expected, digits = 2) => assert.equal(Number(actual.toFixed(digits)), expected);

test('the final balance is the closed formula of an annuity', () => {
  const result = savings({ initial: 1000, monthly: 100, rate: 5, years: 10 });
  const i = 0.05 / 12;
  const growth = (1 + i) ** 120;
  near(result.final, Number((1000 * growth + (100 * (growth - 1)) / i).toFixed(2)));
});

test('the contributions and the interest add up to the final balance', () => {
  const result = savings({ initial: 1000, monthly: 100, rate: 5, years: 10 });
  assert.equal(result.contributed, 13000);
  near(result.contributed + result.interest, Number(result.final.toFixed(2)));
});

test('a rate of 0 keeps what was put in', () => {
  const result = savings({ initial: 0, monthly: 100, rate: 0, years: 10 });
  assert.equal(result.final, 12000);
  assert.equal(result.interest, 0);
  assert.ok(result.years.every((row) => row.cumulativeInterest === 0));
});

test('with no contribution the initial amount grows by monthly compounding', () => {
  const result = savings({ initial: 10000, monthly: 0, rate: 3, years: 1 });
  near(result.final, 10304.16);
});

test('the year table has one row for each year', () => {
  const result = savings({ initial: 500, monthly: 50, rate: 4, years: 3 });
  assert.deepEqual(result.years.map((row) => row.year), [1, 2, 3]);
  assert.deepEqual(result.years.map((row) => row.contributed), [1100, 1700, 2300]);
  assert.equal(result.years.at(-1).balance, result.final);
  near(result.years[1].cumulativeInterest, Number((result.years[0].interest + result.years[1].interest).toFixed(2)));
  assert.equal(result.years.at(-1).cumulativeInterest, result.interest);
  near(result.years.reduce((total, row) => total + row.interest, 0), Number(result.interest.toFixed(2)));
});

test('the interest of a year grows with the balance', () => {
  const { years } = savings({ initial: 1000, monthly: 100, rate: 5, years: 5 });
  years.slice(1).forEach((row, i) => assert.ok(row.interest > years[i].interest));
});

test('the same monthly amount produces a yearly investment minus savings gap', () => {
  const rows = compareSavings({ monthly: 100, savingRate: 0, investingRate: 5, years: 10 });
  assert.equal(rows.length, 10);
  near(rows[0].invested, 1227.89);
  assert.equal(rows[9].cash, 12000);
  near(rows[9].difference, 3528.23);
});

test('savings can lead, and identical projections tie', () => {
  const inputs = { monthly: 100, savingRate: 5, investingRate: 0, years: 1 };
  near(compareSavings(inputs)[0].difference, -27.89);
  assert.equal(compareSavings({ ...inputs, investingRate: 5 })[0].difference, 0);
  assert.equal(compareSavings({ ...inputs, monthly: 0 })[0].difference, 0);
});

test('both comparison balances stack their own gains on the same contributions', () => {
  for (const savingRate of [0, 3, 8]) {
    const rows = compareSavings({ monthly: 100, savingRate, investingRate: 3, years: 5 });
    for (const row of rows) {
      near(row.contributed + row.cashInterest, Number(row.cash.toFixed(2)));
      near(row.contributed + row.investmentGain, Number(row.invested.toFixed(2)));
      near(row.investmentGain - row.cashInterest, Number(row.difference.toFixed(2)));
    }
  }
});

test('withdrawal taxes only positive gains and settles to cents', () => {
  assert.deepEqual(withdrawal(1123.456, 1000, 19), {
    grossGain: 123.46, gainTaxDue: 23.46, netGain: 100, payout: 1100,
  });
  assert.equal(withdrawal(900, 1000, 19).payout, 900);
  assert.equal(withdrawal(1200, 1000, 100).payout, 1000);
  assert.equal(withdrawal(1200, 1000, 0).payout, 1200);
});
