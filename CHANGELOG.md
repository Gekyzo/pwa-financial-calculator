# Changelog

Technical changes, newest first. What a user sees of a version goes to `release-notes/`, in each language of the app.

## Unreleased

No change.

## 0.1.17 - 2026-12-18

- Separate mobile result width from the 660px sticky positioning breakpoint.

## 0.1.16 - 2026-12-18

- Estimate full withdrawal proceeds and compare gains after tax in both investing calculators.
- Render localized optgroups for enabled calculators in the mobile picker.

## 0.1.15 - 2026-12-18

- Cache five calculator landscapes in a shared SVG and select each scene by fragment.
- Extend the sticky mobile result across the scroll area while retaining the form gutters.
- Give sticky mobile results an opaque backing independent of stale result opacity.
- Move compact navigation below the scroll area and hide the brand at widths up to 560px.
- Share the cached Sprout SVG across the favicon, wide-screen header and onboarding.
- Build an offline Android App Bundle with local WebView assets and system JSON document pickers.

## 0.1.14 - 2026-12-18

- Persist term units per calculator and normalize monthly durations before computing schedules.
- Reuse the deposit growth formula for a monthly accrual table and stacked net balance chart.
- Share stacked area rendering across schedules. Track cumulative loan repayments and both comparison returns by year.
- Stack cumulative interest above contributions in the balance chart while keeping yearly interest in the savings table.

- Rename the savings calculator to Compound interest and group it under Investing while preserving the `savings` ID.
- Compare monthly saving and investing with two balance series, yearly differences and offline shell v6.
- Add bilingual calculator categories and group enabled tools independently of navigation order.
- Style the walkthrough with workspace tokens and the shared brand sprite.
- Adopt responsive calculator workspaces with interactive balance charts, hash navigation, localized scenario storage and offline shell v5.
- Compare two gross salaries using the same payment schedule and show signed net differences.
- Add offline Spanish payroll estimates with 2026 withholding and employee contribution rules.

## 0.1.13 - 2026-10-31

- **What's new** shows a `**text**` of a note bold (VER-22): `textParts` in `src/onboarding.js` gives the parts of a paired `**` with `strong: true`, also across keys, and `src/ui/whatsnew.js` draws them in a `<strong>`; a `**` with no pair stays as text.
- **Delete all data** in Settings › Backup, as in pwa-template (SET-2): `resetAll` in `src/storage.js` removes each `localStorage` key of the app, `<slug>.*`, and no key of another app of the origin; the page loads again as a new install. Keys `settings.reset`, `reset.confirm`, `error.resetFailed`.

## 0.1.12 - 2026-10-28

- New art in `icons/source.png`, a stack of gold coins with a green sprout; `npm run icons` wrote the PNG icons and the logo again (VER-15).

## 0.1.11 - 2026-10-25

- `es`: the rate is `tipo` (`field.rate`, `choice.solve.rate`, `result.rate` and the `about.solve.*` texts), apart from `Intereses`, the money; `nav.interest` stays `Interés`.

## 0.1.10 - 2026-10-25

- A choice field sets `--segment-count` and `--segment-index` on its `.segmented`: the design system sizes the knob only for 2 or 3 segments, so the 4 of the simple interest unknown drew a 1/3-wide knob on the first segment (CALC-17).
- A choice field built with `explained` shows `about.<field>.<option>` of the chosen option in a `calc-choice-about` paragraph, the `aria-describedby` of its group; the unknown of simple interest uses it (CALC-18).

## 0.1.9 - 2026-10-24

- `app.title` is a translated descriptor, then the brand (`<descriptor> - <short_name>`), so the title follows the language; the static `<title>` and the manifest `name` and `description` hold the fallback text of their `lang`. A test in `tests/i18n.test.js` keeps them in step.

## 0.1.8 - 2026-10-24

- Release notes: `release-notes/<lang>.md`, one file per catalog, released with the version by `npm run release`, which stops when the languages disagree. The app shows the unseen versions in a What's new sheet after an update (`nextSeen`, seen version in storage) and every version from Settings › Help. This file is now the technical record.

## 0.1.7 - 2026-10-24

- The message that shows after an action, with its undo, is a raised card in the colours of the screen. It is no longer a black box in light and a white box in dark.

## 0.1.5 - 2026-10-24

- The icon of Settings is a gear, as in the other apps of the family.

## 0.1.4 - 2026-10-24

- The app is now called **Compound**.
- The new look of the family of apps: the Geist font, a stone ground, square corners and green
  for the main action.
- From 600px the rail stands at the side of the hand.

## 0.1.3 - 2026-10-16

- A new app icon, drawn in the style that the family of apps shares.

## 0.1.2 - 2026-10-15

- Chrome now offers to install the app when another app of the same site is installed.

## 0.1.1 - 2026-10-15

- Thousands separators everywhere, also in the fields: `200.000` in the Spanish format, `200,000` in
  the British and US ones. Typed numbers follow the marks of the format.
- Settings → Number and date format: show money and dates in Spanish, British or US format,
  apart from the language of the texts. Automatic follows the region of the phone.
- Loan and mortgage calculator: monthly payment, total interest and a table by year.
- Term deposit calculator: interest at maturity, monthly or yearly, the withholding and the APY.
- Savings calculator: an initial amount and a monthly contribution, with a table by year.
- Simple interest calculator: solve the interest, the principal, the rate or the term.
- Each calculator keeps its last values, and can go back to its initial values.
