import { test } from 'node:test';
import assert from 'node:assert/strict';
import { salary } from '#salary';

test('ordinary payroll with twelve equal payments', () => {
  assert.deepEqual(salary({ gross: 30000, payments: '12' }), {
    monthly: 1927, extra: 0, annual: 23124, social: 1950, withheld: 4926, rate: 16.42,
  });
});

test('two extras carry withholding while contributions stay on ordinary payslips', () => {
  const out = salary({ gross: 30000, payments: '14' });
  assert.equal(out.monthly, 1628.50);
  assert.equal(out.extra, 1791);
  assert.equal(out.monthly * 12 + out.extra * 2, 23124);
});

test('zero pay, exemption and withholding limit', () => {
  assert.equal(salary({ gross: 0 }).annual, 0);
  assert.equal(salary({ gross: 15876 }).rate, 0);
  assert.equal(salary({ gross: 18000 }).rate, 5.07);
});

test('contributions include all three solidarity brackets above the cap', () => {
  assert.equal(salary({ gross: 100000 }).social, 4061.61);
});
