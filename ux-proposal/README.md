# Compound · Interactive proposal

Open [index.html](index.html) directly in a modern browser. Keep the directory together. For HTTP evaluation, serve this directory alone on an unused port, for example with `python3 -m http.server 8117 --bind 127.0.0.1` from this folder. Visit http://127.0.0.1:8117/. No setup, compilation, CDN or production connection is required.

## Try a decision

1. Use the Loan slider to shorten the term. Compare the payment with total interest. Switch Chart to Table and inspect the last balance. Typed values support the full limits even when a slider covers only a typical range.
2. Save a scenario, then open Saved. Select a name to load a working copy. Use the three dots to edit the original, duplicate or delete. Editing updates a snapshot only after Save changes and confirmation of its name. Opening a scenario replaces that calculator's current draft. New scenario starts from defaults.
3. In Salary choose Compare two and 14 payments. Change B, return to one salary and reopen comparison. In Interest try solving for principal at zero rate.
4. In Settings choose English with España formatting. Try a JSON round trip, undo the import, hide a module or replay the introduction.
5. Open **Prototype review** in the footer or press **Alt+R**. Inspect the design system and rationale, simulate a version update or storage failure, and select Normal to exit the simulation. Reset demonstration data restores the twenty examples. Delete all data in Settings starts with an empty library and introduction.

The demo opens as a returning user. It stores mock records and current inputs under `compound.ux-proposal.v1` and reserves its own .corrupt suffix. It never reads or clears production keys. Use fictional data. File URL storage varies by browser. If unavailable, keep the tab open. The exported JSON covers calculator inputs only.

## Files

* index.html loads three classic scripts in sequence for local file compatibility. domain.js is a standalone snapshot of the repository calculation, parsing, translation and release logic with embedded notes. ui.js renders the workspace. app.js owns state, routes, library, dialogs and local simulations.
* style.css holds tokens, components, responsive rules and motion preferences. landscape.svg is an original illustration. Geist is copied from the repository's vendored design system.
* [Audit](docs/functional-audit.md) · [Parity matrix](docs/functional-parity.md) · [Visual direction](docs/design-rationale.md) · [Simulation boundaries](docs/simulated-behaviors.md) · [Verification](docs/verification.md)
