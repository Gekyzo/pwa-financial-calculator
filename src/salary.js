// Spain, 2026. General scheme, permanent contract, uniform monthly contribution base.
// Employee shares for common contingencies, unemployment, training and MEI, plus solidarity.
const cents = (value) => Math.round(value * 100) / 100;

const contributions = (gross) => {
  const cap = 5101.20 * 12;
  const excess = Math.max(0, gross - cap);
  return cents(Math.min(gross, cap) * (0.047 + 0.0155 + 0.001 + 0.0015)
    + Math.min(excess, cap * 0.1) * 0.0019
    + Math.min(Math.max(0, excess - cap * 0.1), cap * 0.4) * 0.0021
    + Math.max(0, excess - cap * 0.5) * 0.0024);
};

// AEAT withholding algorithm, situation 3, under 65, no dependants.
const workReduction = (income) => {
  if (income <= 14852) return 7302;
  if (income <= 17673.52) return cents(7302 - 1.75 * (income - 14852));
  if (income < 19747.50) return cents(2364.34 - 1.14 * (income - 17673.52));
  return 0;
};

const scale = (base) => {
  if (base > 300000) return 125901.50 + (base - 300000) * 0.47;
  if (base > 60000) return 17901.50 + (base - 60000) * 0.45;
  if (base > 35200) return 8725.50 + (base - 35200) * 0.37;
  if (base > 20200) return 4225.50 + (base - 20200) * 0.30;
  if (base > 12450) return 2365.50 + (base - 12450) * 0.24;
  return base * 0.19;
};

export const salary = ({ gross, payments }) => {
  const social = contributions(gross);
  const income = gross - social;
  const base = Math.max(0, income - 2000 - workReduction(income));
  const quota = Math.max(0, scale(base) - scale(5550));
  const limit = gross <= 35200 ? Math.max(0, gross - 15876) * 0.43 : Infinity;
  const rate = gross ? Math.floor(Math.min(quota, limit) * 10000 / gross) / 100 : 0;
  const withheld = cents(gross * rate / 100);
  const afterTax = gross - withheld;
  // Contributions for extra payments are spread over the twelve ordinary payslips.
  const extra = payments === '14' ? afterTax / 14 : 0;
  const annual = cents(afterTax - social);
  return { monthly: cents((annual - 2 * extra) / 12), extra: cents(extra), annual, social, withheld, rate };
};
