# Calculators

The domain of the app: six calculators of money. Each one is a section and a module (MOD-1).
The name of the app is Compound in `es` and in `en`.

## Numbers

- **CALC-1** `parseNumber` reads a typed number by the marks of the format (I18N-8): in `es-ES`,
  `.` for thousands and `,` for decimals; in `en-GB` and `en-US`, the other way round. It drops
  spaces of every kind. The thousands mark must split the digits in groups of three, and the
  decimal mark comes at most one time: in `es-ES`, `200.000`, `200000` and `3,2` are valid, and
  `3.2` is `error.badGrouping` with the two marks, never 32. A blank text is `error.required`; a
  text with any other character is `error.notNumber`.
- **CALC-2** Money is in euros. `formatMoney`, `formatPercent` and `formatNumber` use the format
  of I18N-8, not the language of the texts: English texts can show `1.234,50 €`. The groups of
  thousands always show, for four digits too (`1.000,50 €`). A percentage shows at most three
  decimals.
- **CALC-3** A result keeps its full precision. It is rounded to cents only for the screen, and in
  the schedule of a loan (CALC-4).

## Loan

- **CALC-4** `loan` gives the fixed monthly payment of a loan or a mortgage (French amortisation):
  with `i` the annual rate / 12 and `n` the months, the payment is `P·i / (1 − (1+i)^−n)` rounded
  to cents, and `P / n` for a rate of 0. Each month pays the interest of the balance, in cents, and
  the rest of the payment goes to the principal. The last month pays what is left, so the balance
  closes at 0. The schedule groups the months by year: principal, interest and the balance at its
  end. 200 000 € at 3.2 % over 25 years is 969.36 € a month.
  Stack cumulative interest paid above principal repaid and overlay the remaining balance as a dashed line.

## Deposit

- **CALC-5** `deposit` gives the interest of a term deposit of `m` months at the annual rate `r`
  (TIN). The interest is paid at maturity (`P·r·m/12`), monthly (`P·((1+r/12)^m − 1)`) or
  annually (`P·((1+r)^(m/12) − 1)`). The withholding, a percent of the gross interest, comes off
  it; Spain withholds 19 %. The final amount is the deposit plus the net interest.
  Show monthly accrued net interest stacked above the original deposit, starting at zero interest. The monthly table lists cumulative gross interest, withholding, net interest and net balance. Accrual does not imply a monthly payout.
- **CALC-6** The APY (TAE) is the growth of 1 € over the term, taken to one year:
  `growth^(12/m) − 1`. Monthly compounding at 3 % is 3.042 %.

## Savings

- **CALC-7** `savings` grows an initial amount and a contribution at the end of each month,
  compounded monthly at the annual rate `r`: `P(1+i)^n + C·((1+i)^n − 1)/i` with `i = r/12`, and
  `P + C·n` for a rate of 0. The table has a row for each year: what was put in up to its end, the
  interest of that year and the balance at its end.
  Stack cumulative interest above contributions. The lower boundary starts at the initial amount and the upper boundary tracks the total balance. Each year’s tooltip shows both amounts and the balance.

## Simple interest

- **CALC-8** `simpleInterest` solves `I = P·r·t` for the unknown that the user picks: the
  interest, the principal, the rate or the years. An unknown with a divisor of 0 (a principal at
  a rate of 0, for one) is `error.zeroDivisor`.

## Fields

- **CALC-9** `CALCULATORS` describes each calculator: its fields, and the results and the table of
  its values. A field is a number of a kind (money, percent, years, months) inside a range,
  or a choice. A choice of
  simple interest picks the unknown, and the screen does not ask that field.

  Every term input has a Months/Years dropdown. Default to the unit listed below and
  preserve the duration when switching. Save the selected unit as optional `termUnit`
  alongside the input text. Reset restores the default. Convert to the listed unit before
  computing. Monthly schedules accept one or more whole months, including fractional years
  equivalent to whole months, with unchanged maximum durations. Simple interest accepts
  fractional terms in either unit and still reports solved time in years.

  | Calculator | Fields | Results |
  |---|---|---|
  | loan | amount, rate, years | payment, total interest, total paid; a table by year |
  | deposit | amount, rate, months, compounding, withholding | final amount, net interest, gross interest, withheld, APY |
  | savings | initial amount, monthly contribution, rate, years, tax on gains | net payout, contributed, gross gain, tax and net gain; a table by year |
  | invest | monthly contribution, savings rate, investment return, years, tax on gains | after-tax difference, withdrawal breakdowns, contributed and a yearly comparison |
  | interest | solve, principal, rate, years, interest | the unknown that it solves |
  | salary | gross annual pay, payments | ordinary monthly net, each extra if applicable, annual net, contributions, withholding and rate |

- **CALC-10** `validate` checks the fields that the screen asks. A field that is blank is
  `error.required`, one that is not a number is `error.notNumber`, one out of its range is
  `error.outOfRange` with its `min` and `max`, and a whole field with decimals is
  `error.notWhole`. An unknown choice is the first option. Only valid fields give results.

## Doc

- **CALC-11** The doc is `{ version: 1, format, inputs: { <calculator>: { <field>: text } } }`,
  stored as JSON under `pwa-financial-calculator.inputs`. `format` is the format that the texts are in. It keeps the text of a field as the user typed it,
  valid or not, cut at 40 characters, so a reload shows the same screen. A field with no text
  shows its initial value in the format of I18N-8.
- **CALC-12** `normalizeInputs` accepts a doc of version 1. It keeps the texts of known fields of
  known calculators and an offered format, and drops the rest. `alignInputs` puts the texts in the
  format in use, at the start and after each change of the format: a valid number is written
  again with the new marks (`200.000` becomes `200,000`), and any other text stays as typed. A doc
  with no format is taken to be in the format in use. A stored doc that is not valid is kept under
  `pwa-financial-calculator.inputs.corrupt`, and the app starts with the initial values.
- **CALC-13** `resetInputs` puts one calculator back to its initial values. An unknown calculator
  or field is `error.fieldMissing`, and nothing changes.

## Screen

- **CALC-14** Each calculator is a responsive workspace: its fields, its results, a table
  by year for the loan and savings, and **Initial values** (CALC-13). A number field takes a decimal
  keyboard. The results change on each keystroke, with no button. On leaving a field, a valid
  number is written again with the marks of the format: `200000` becomes `200.000` in `es-ES`. The first result is the main
  one, larger and across the grid.
- **CALC-15** A field that is not valid shows its message under it, and the results and the
  table stay in sight, dimmed, until the fields are valid again. Values with no result
  (CALC-8) show the message in place of the results.
- **CALC-16** A keystroke keeps the form, so the field keeps its focus. The form is built again
  only when the language, a choice or a reset changes its fields.
- **CALC-17** A choice is a segmented control. Each option has its own pressed state and visible highlight, including all four simple interest unknowns.
- **CALC-18** Under the choice of the unknown of simple interest, a paragraph says what the chosen
  option calculates, which fields to enter and what the result is for. It changes with the choice.

## Spanish net salary

- **CALC-19** Estimate 2026 payroll for a single employee under 65 without dependants or
  special deductions, employed permanently all year in common tax territory. Show the
  assumptions below the payment choice. Assume gross equals the contribution base before
  the cap, ignoring occupational minimums. Apply the 6.5% employee share up to €5,101.20
  per month and solidarity above it under [Order PJC/297/2026](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-7296).
  Apply the [AEAT withholding algorithm](https://sede.agenciatributaria.gob.es/static_files/Sede/Programas_ayuda/Retenciones/2026/Algoritmo%20Retenciones-2026_10sept.pdf)
  for situation 3, including the work reduction, €2,000 expenses, €5,550 minimum and
  withholding limit. Truncate the percentage to two decimals. Split gross and withholding
  equally over 12 or 14 payments and contributions over the 12 ordinary payments.

- **CALC-20** Salary starts in single mode. Comparison keeps the original gross as A and
  asks for B. Calculate both with the same payment count and assumptions. Show B minus A
  for monthly and annual net pay and, with 14 payments, each extra payment. Compare the
  rounded amounts shown. Display both sets of net amounts, contributions, withholding
  and rates side by side. Single mode ignores the stored B input until comparison resumes.

## Saved scenarios

- **CALC-21** The library starts empty. A valid calculation can be saved under a nonblank name of up to 64 characters. Store the calculator ID, its field texts, format, numeric record ID and name under `pwa-financial-calculator.scenarios`. Local scenarios are separate from v1 input backups and cleared by Delete all data. Invalid stored collections are quarantined. Failed writes show a warning.
- **CALC-22** Opening loads a copy over that calculator's current inputs. Editing retains the ID until explicit save or leaving the calculator. New starts at defaults. Ask before enabling a disabled calculator. Duplicating creates an independent entry. Confirm single or multiple deletion.
- **CALC-23** Search names, filter by calculator, order by most recent save, name or tool, and paginate six at a time. Select page applies to the visible records. Recompute amounts from stored fields using the active number format.
- **CALC-24** Range controls offer common values for loan, deposit, savings and investment comparison inputs. Direct entry retains the full limits of CALC-9. A slider at its endpoint never changes typed text until moved. During invalid entry, disable saving and dim any prior result.

## Calculator categories

- **CALC-25** Each calculator has one primary category. Savings includes term deposit, Borrowing includes loan, Income & Taxes includes salary and Financial maths includes simple interest. Investing includes Compound interest (Interés compuesto, internal ID `savings`) and Save vs invest (Ahorrar vs. invertir). Each category has an English and Spanish label.
- **CALC-26** Group supplied sections in category order, preserving section order within each group. In the compact selector, render each nonempty category as a localized native `optgroup`. Keep Settings and Saved as standalone options after the groups. Keep the sidebar flat in its existing order. See the [category assessment](../calculator-categories.md).

## Saving versus investing

- **CALC-27** Start both balances at zero and apply CALC-7 separately to the same month-end contribution (default €100, zero allowed). Use nominal annual rates from 0 to 100% (defaults 0% saved and 5% invested) over 1–720 whole months (default 10). Show investment minus savings, including negative differences. Plot savings and investments separately on the same scale, stacking each cumulative return above the common contributions, and show both balances and the difference for each year in the table. Explain that rates are assumptions and exclude fees.

- **CALC-28** Both investing calculators estimate a full withdrawal at term. Apply one editable rate (0–100%, default 19% including older scenarios) to positive gains only. Round gross gains then tax to cents. Show gross gains, estimated tax, net profit and the transfer including contributions. Compare the two net profits in CALC-27. Keep charts and annual schedules before tax.
