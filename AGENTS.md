# Repository Guidelines

## Project Structure

This offline financial calculator uses plain HTML, CSS and JavaScript ES modules. Start with `index.html`, `styles.css` and the entry point `src/app.js`. The service worker lives in `sw.js`.

- Keep formulas in `src/loan.js`, `deposit.js`, `savings.js` and `interest.js`. Define fields and results in `src/calculators.js`.
- Put views in `src/ui/` and translated strings in `src/locales/`. Update both Spanish and English catalogs.
- Find icons in `icons/` and `icons.svg`. Run `npm run ds` here to refresh `vendor/design-system/` from `../pwa-design-system/`.
- Consult `docs/spec/` for behavior and allowed module dependencies.

## Development Commands

Use Node.js 20 or newer and Python 3. No dependency installation or build step is required.

- `npm run serve` serves the app at http://localhost:8082.
- `npm test` runs the full Node.js test suite.
- `npm run hooks` enables the repository’s Git hooks for this clone.
- `npm run icons` regenerates PNGs from `icons/source.png`.

## Coding Style

Use two-space indentation, single quotes, semicolons and camelCase identifiers. Match surrounding code. No formatter or linter is configured.

Import source modules by alias, such as `#loan`. Keep the browser import map in `index.html` aligned with `package.json`. Keep state operations pure and pass storage into functions so tests can supply a fake. Never import `src/app.js`.

## Testing

Name tests `tests/<module>.test.js`. Use `node:test` and `node:assert/strict`. Run a focused suite with `node --test tests/loan.test.js`. Cover known results and edge cases such as zero interest and final payment rounding. No numeric coverage threshold is configured.

## Commits and Review

The project uses direct commits to `main` without pull requests. Write a capitalized English imperative subject without a prefix, such as “Render bold text in the release notes”. Explain the reasoning in the body.

Commit behavior changes with their corresponding rules in `docs/spec/`. Record technical changes in English in `CHANGELOG.md`. For user-visible changes, add a bullet under `Unreleased` in both `release-notes/en.md` and `release-notes/es.md` in the same commit.
