# How to organise Compound’s calculators

**Recommendation** — Give every calculator a primary category now. Keep all six tools directly accessible in the sidebar and mobile selector. Revisit visible grouping when the catalogue reaches roughly eight to ten tools, or sooner if several categories have multiple entries.

## What users come to do

| Calculator | User question | Primary category |
| --- | --- | --- |
| Loan / Mortgage | What will I pay each month and in total? | Borrowing |
| Term deposit | What will my deposit earn after withholding? | Savings |
| Compound interest | How much will my initial balance and monthly contributions grow? | Investing |
| Save vs invest | How do two rates affect the same monthly contributions? | Investing |
| Simple interest | What principal, rate, term or interest completes this calculation? | Financial maths |
| Net salary | How much will I take home under each salary offer? | Income & Taxes |

Simple interest applies to both borrowing and saving. Financial maths gives it a stable home across those uses.

Compound interest supports a basic investment projection. For instance, someone could model €300 in monthly contributions at an assumed 7% annual rate. The calculator applies that rate consistently. It does not model changing returns.

## Where savings and investing diverge

Savings users often have a target amount or deadline and want to know what to set aside. Investors may want to compare uncertain returns over long periods and see how fees, inflation and taxes affect the outcome. Compound interest and Save vs invest share monthly compounding logic.

## Category names and possible additions

Use short headings in both languages. The surrounding interface already establishes that these are calculators.

| English | Spanish | Possible additions |
| --- | --- | --- |
| Savings | Ahorro | Savings goal, emergency fund, account comparison |
| Investing | Inversión | Investment growth, cost averaging, dividends, return on investment, retirement |
| Borrowing | Financiación | Early repayment, refinancing, debt payoff, borrowing capacity |
| Income & Taxes | Ingresos e impuestos | Gross salary, freelance income, income tax, capital gains tax |
| Financial maths | Matemáticas financieras | Compound interest, inflation, purchasing power, effective rate, present value |

## Navigation options

| Approach | Benefit | Cost |
| --- | --- | --- |
| Flat list | All six tools are easy to scan and open directly | Scanning takes longer as the list grows |
| Non-interactive headings | Related tools stay together and remain directly accessible | Single-item groups consume space, especially when users disable tools |
| Category-first navigation | Shortens the initial list for a large catalogue | Requires a category decision before opening a tool |

A compact interim layout could put Compound interest, Term deposit and Simple interest under **Savings & Growth**, with **Borrowing** and **Income & Taxes** each containing one tool. That would make Simple interest harder to find for borrowers. Disabling three tools could also leave three headings for three calculators. The flat list is the better fit today.

When grouping becomes useful, use headings in the sidebar and native HTML `optgroup` elements in the compact selector. Omit empty categories and keep Saved and Settings separate. Check the layout with a reduced set of enabled calculators in both languages. The [calculator specification](spec/07-calculators.md#calculator-categories) defines the internal grouping rules.

## Suggested expansion order

These are candidates for future work. Each row describes the additional question a tool would answer.

| Priority | Calculator | User question |
| --- | --- | --- |
| 1 | Savings goal | How much should I contribute each month to reach a target by a deadline? |
| 2 | Investment growth | How would different returns and fees affect my portfolio? |
| 3 | Early loan repayment | How much interest or time would an extra payment save? |
| 4 | Inflation | What will a future balance buy in today’s money? |
| 5 | Gross salary from net | What gross offer would meet my take-home target? |
| 6 | Financial independence (FIRE) | When could my investments cover my spending under my assumptions? |

With those additions, the sidebar could look like this.

```text
Savings
  Savings goal
  Term deposit

Investing
  Compound interest
  Save vs invest
  Investment growth
  Financial independence

Borrowing
  Loan / Mortgage
  Early repayment

Income & Taxes
  Net salary
  Gross salary

Financial maths
  Simple interest
  Inflation

Saved
Settings
```
