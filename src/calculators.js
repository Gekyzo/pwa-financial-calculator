import { loan } from '#loan';
import { deposit, depositSchedule, COMPOUNDING } from '#deposit';
import { withdrawal, compareSavings, savings } from '#savings';
import { simpleInterest, SOLVE } from '#interest';
import { salary } from '#salary';

export const CATEGORIES = ['savings', 'investing', 'borrowing', 'incomeTaxes', 'financialMaths'];

// The calculators, in the order of the navigation. A field is a number of a `kind` (money,
// percent, years, months) between `min` and `max`, whole when `whole`, or a `choice` of
// `options`, with a paragraph about the chosen option when `explained`. `initial` is its value before the user types one. `compute` takes the values of the
// fields and gives the results as `{ key, kind, value }` and, for some, a table by year.
export const IDS = ['loan', 'deposit', 'savings', 'invest', 'interest', 'salary'];

const MAX_MONEY = 1e9;
const money = (name, initial, min = 0.01) => ({ name, kind: 'money', min, max: MAX_MONEY, initial });
const percent = (name, initial) => ({ name, kind: 'percent', min: 0, max: 100, initial });
const choice = (name, options, explained = false) => ({ name, kind: 'choice', options, initial: options[0], explained });

const result = (key, kind, value) => ({ key, kind, value });

export const CALCULATORS = {
  loan: {
    category: 'borrowing',
    fields: [money('amount', 200000), percent('rate', 3.2), { name: 'years', kind: 'years', min: 1, max: 50, whole: true, initial: 25 }],
    compute: (values) => {
      const out = loan(values);
      return {
        results: [
          result('payment', 'money', out.payment),
          result('totalInterest', 'money', out.totalInterest),
          result('totalPaid', 'money', out.totalPaid),
        ],
        table: {
          columns: [
            { key: 'year', kind: 'count' },
            { key: 'principal', kind: 'money' },
            { key: 'interest', kind: 'money' },
            { key: 'balance', kind: 'money' },
          ],
          rows: out.years,
        },
      };
    },
  },
  deposit: {
    category: 'savings',
    fields: [
      money('amount', 10000),
      percent('rate', 3),
      { name: 'months', kind: 'months', min: 1, max: 120, whole: true, initial: 12 },
      choice('compounding', COMPOUNDING),
      percent('tax', 19),
    ],
    compute: (values) => {
      const out = deposit(values);
      return {
        results: [
          result('final', 'money', out.final),
          result('net', 'money', out.net),
          result('gross', 'money', out.gross),
          result('withheld', 'money', out.tax),
          result('apy', 'percent', out.apy),
        ],
        table: {
          columns: [
            { key: 'month', kind: 'count' },
            ...['gross', 'tax', 'net', 'balance'].map((key) => ({ key, kind: 'money' })),
          ],
          rows: depositSchedule(values),
        },
      };
    },
  },
  savings: {
    category: 'investing',
    fields: [
      money('initial', 1000, 0),
      money('monthly', 100, 0),
      percent('rate', 5),
      { name: 'years', kind: 'years', min: 1, max: 60, whole: true, initial: 10 },
      percent('gainTax', 19),
    ],
    compute: (values) => {
      const out = savings(values);
      const net = withdrawal(out.final, out.contributed, values.gainTax);
      return {
        results: [
          result('payout', 'money', net.payout),
          result('contributed', 'money', out.contributed),
          result('grossGain', 'money', net.grossGain),
          result('gainTaxDue', 'money', net.gainTaxDue),
          result('netGain', 'money', net.netGain),
        ],
        table: {
          columns: [
            { key: 'year', kind: 'count' },
            { key: 'contributed', kind: 'money' },
            { key: 'interest', kind: 'money' },
            { key: 'balance', kind: 'money' },
          ],
          rows: out.years,
        },
      };
    },
  },
  invest: {
    category: 'investing',
    fields: [
      money('monthly', 100, 0),
      percent('savingRate', 0),
      percent('investingRate', 5),
      { name: 'years', kind: 'years', min: 1, max: 60, whole: true, initial: 10 },
      percent('gainTax', 19),
    ],
    compute: (values) => {
      const rows = compareSavings(values);
      const final = rows.at(-1);
      const cash = withdrawal(final.cash, final.contributed, values.gainTax);
      const invested = withdrawal(final.invested, final.contributed, values.gainTax);
      return {
        results: [
          result('netDifference', 'money', invested.netGain - cash.netGain),
          result('contributed', 'money', final.contributed),
          ...['grossGain', 'gainTaxDue', 'netGain', 'payout'].map((key) => ({
            ...result(key, 'money', cash[key]), second: invested[key],
          })),
        ],
        table: {
          columns: [
            { key: 'year', kind: 'count' },
            { key: 'cash', kind: 'money' },
            { key: 'invested', kind: 'money' },
            { key: 'difference', kind: 'money' },
          ],
          rows,
        },
      };
    },
  },
  interest: {
    category: 'financialMaths',
    fields: [
      choice('solve', SOLVE, true),
      money('principal', 5000),
      percent('rate', 4),
      { name: 'years', kind: 'years', min: 0.01, max: 100, initial: 3 },
      money('interest', 600, 0),
    ],
    // The field that the calculator solves is not asked.
    hidden: (values) => [values.solve],
    compute: (values) => {
      const out = simpleInterest(values);
      if (out.error) return out;
      const kind = { interest: 'money', principal: 'money', rate: 'percent', years: 'years' }[values.solve];
      return { results: [result(values.solve, kind, out.value)] };
    },
  },
  salary: {
    category: 'incomeTaxes',
    fields: [
      choice('salaryMode', ['single', 'compare']),
      money('gross', 30000, 0),
      money('secondGross', 35000, 0),
      choice('payments', ['12', '14'], true),
    ],
    hidden: (values) => values.salaryMode === 'compare' ? [] : ['secondGross'],
    compute: (values) => {
      const first = salary(values);
      const second = values.salaryMode === 'compare'
        ? salary({ gross: values.secondGross, payments: values.payments })
        : null;
      const results = [];
      const add = (key, name, kind = 'money') => {
        const item = result(key, kind, first[name]);
        if (second) item.second = second[name];
        results.push(item);
      };
      if (second) {
        const difference = (name) => Math.round((second[name] - first[name]) * 100) / 100;
        results.push(result('monthlyChange', 'money', difference('monthly')));
        results.push(result('annualChange', 'money', difference('annual')));
        if (values.payments === '14') results.push(result('extraChange', 'money', difference('extra')));
      }
      add('monthlyNet', 'monthly');
      if (values.payments === '14') add('extraNet', 'extra');
      add('annualNet', 'annual');
      add('social', 'social');
      add('irpf', 'withheld');
      add('irpfRate', 'rate', 'percent');
      return { results };
    },
  },
};

// The fields of a calculator that the screen asks, for the values of its choice fields.
export const shownFields = (id, values) => {
  const { fields, hidden } = CALCULATORS[id];
  const skip = hidden ? hidden(values) : [];
  return fields.filter((field) => !skip.includes(field.name)).map((field) =>
    field.name === 'gross' && values.salaryMode === 'compare' ? { ...field, label: 'firstGross' } : field,
  );
};

// Accept visible sections so callers can include Settings and Saved without special cases.
export const groupCalculators = (sections = IDS) => CATEGORIES
  .map(category => ({
    category,
    ids: sections.filter(id => CALCULATORS[id]?.category === category),
  }))
  .filter(group => group.ids.length > 0);
