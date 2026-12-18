// Savings with an initial amount and a contribution at the end of each month, compounded
// monthly. `rate` is the annual nominal rate in percent. Each row of `years` holds what was put
// in, annual and cumulative interest, and the closing balance.
export const savings = ({ initial, monthly, rate, years }) => {
  const months = Math.round(years * 12);
  const i = rate / 100 / 12;
  const byYear = [];
  let balance = initial;
  for (let month = 1; month <= months; month += 1) {
    const interest = balance * i;
    balance += interest + monthly;
    const year = Math.ceil(month / 12);
    const row = byYear[year - 1] ?? (byYear[year - 1] = { year, contributed: 0, interest: 0, balance });
    row.contributed = initial + monthly * month;
    row.interest += interest;
    row.balance = balance;
    row.cumulativeInterest = Math.max(0, balance - row.contributed);
  }
  const contributed = initial + monthly * months;
  return { final: balance, contributed, interest: balance - contributed, years: byYear };
};

// Full withdrawal after compounding. Round the gain and tax to cents at settlement.
export const withdrawal = (balance, contributed, gainTax = 0) => {
  const grossGain = Math.round((balance - contributed) * 100);
  const tax = Math.round(Math.max(0, grossGain) * gainTax / 100);
  const netGain = (grossGain - tax) / 100;
  return { grossGain: grossGain / 100, gainTaxDue: tax / 100, netGain, payout: contributed + netGain };
};

// Compare equal month-end contributions from a zero opening balance.
export const compareSavings = ({ monthly, savingRate, investingRate, years }) => {
  const project = (rate) => savings({ initial: 0, monthly, rate, years });
  const saved = project(savingRate);
  const invested = project(investingRate);
  return invested.years.map(({ year, contributed, balance }, index) => {
    const cash = saved.years[index].balance;
    return {
      year, contributed, cash, invested: balance, difference: balance - cash,
      cashInterest: saved.years[index].cumulativeInterest,
      investmentGain: invested.years[index].cumulativeInterest,
    };
  });
};
