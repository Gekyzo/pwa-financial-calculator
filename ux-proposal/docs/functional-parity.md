# Functional parity

Chrome means a browser journey exercised the behavior. Differential means outputs were compared directly to repository modules. Review means code inspection only for the named detail. Mock denotes a deliberate simulation. Width checks covered every route at 320 and 768 CSS pixels, with additional visual checks described in verification.md.

|Feature|Existing behavior|Proposed UX|Simulation approach|Verification|
|---|---|---|---|---|
|Sections NAV-1|Five tools and Settings|Icon tabs, compact picker, Saved, hash history|Local routing|Chrome all routes and Back, Forward by review|
|Swipe NAV-2|60 px horizontal, twice vertical, bounded|Drag across content outside fields and tables|Pointer events|Chrome synthetic swipe, boundary logic reviewed|
|Modules MOD-1–3|Hide independently, retain values, fallback|Settings checkboxes, immediate tab change, enable prompt from Saved|Local preferences, brief entrance replaces dust|Chrome hide/show, all-off fallback reviewed|
|Number parsing CALC-1–3|Region marks, whitespace, groups, money, rates|Exact entry with optional quick ranges|Original parser and Intl|Differential all formats, Chrome blur|
|Fields CALC-9–10|Bounds, integer terms, choice fallback|Inline errors, unit suffix, segmented options|Local schema|Differential limits, invalid choices, malformed inputs|
|Draft CALC-11–13|Raw 40-character texts, version 1, per-tool reset|Automatic save while typing, Reset|Local document and normalization|Chrome reload, invalid draft and reset, cap by source tests|
|Editing CALC-14–16|Live, focus retained, stale results dimmed|Separate form, live output, disabled save on invalid data|Local DOM updates|Chrome numeric changes, fraction error and recovery|
|Choices CALC-17–18|Hide unknown and explain it|Pressed state and contextual help|Schema-driven fields|Chrome all solve modes|
|Loan CALC-4|Fixed payment, zero rate, last cent correction|Payment, split, total, annual balance plot and table|Local monthly schedule|Chrome €969.36, zero rate and 25 rows, differential|
|Deposit CALC-5–6|Maturity, monthly, annual, withholding, APY|Payment choice and itemized results|Local growth calculation|Chrome all choices, monthly 3.042%, differential|
|Savings CALC-7|Monthly growth and contributions|Final balance, split, plot and annual table|Local schedule|Chrome 60 rows, differential including zero|
|Simple interest CALC-8|Four unknowns, no solution on zero divisor|Solver, explanation, formula and error|Local algebra|Chrome four paths and zero divisor, differential|
|Salary CALC-19|Spanish assumptions, withholding and social security|Net headline, 12/14 switch, explanatory note|Copied local estimate|Differential and source payroll tests, Chrome switches|
|Comparison CALC-20|Keep B, show rounded differences and both sets|Difference headline, annual and extra deltas, A/B table|Shared inputs|Chrome compare, six rows for 14, return to single, differential|
|Locale I18N-1–9|Automatic or en/es, independent ES/GB/US, samples|Two pickers, localized dates and amounts|Embedded catalogs and region resolution|Chrome Spanish, cross-format import and reload, fallback reviewed|
|Hand and appearance SET-1|Left/right, light/dark/system|Mirror primary actions and control positions, themed surfaces|Local prefs and media query|Chrome dark, left, reset, system listener reviewed|
|Backup SET-1|Timestamped calculator JSON|Settings export|Blob download|Chrome intercepted Blob parsed, OS save untested|
|Restore SET-1|Validate, confirm, convert, undo|File picker, confirmation, timed Undo|File.text, v1 normalization|Chrome bad JSON, wrong schema, Spanish import, undo|
|Erase SET-2|Confirm scoped removal, fresh introduction, failure feedback|Delete all data, separate demo reset|Only demo keys removed|Chrome confirmed deletion, intro and demo reset, cancel and failure reviewed|
|Storage failure|Keep corrupt data aside or operate in memory|Warning in footer and toast|Local quarantine and mock write failure|Chrome storage scenario, genuine denial reviewed|
|Introduction ONB-1–3|New device, skip, arrows, swipe, Escape, replay|Two illustrated steps updated to five tools|Returning demo, fresh after erase|Chrome replay, Next, arrow and close, other exits reviewed|
|History VER-19–23|Localized archive, key and bold markup, unseen versions|Scrollable modal from Help or after update|Embedded notes, seen flag|Chrome archive, bold and upgrade dialog, deferred logic reviewed|
|Install INS-1–3|Available prompt, idle or installed|Conditional Settings action|Mock confirmation, no OS changes|Chrome acceptance, dismissal reviewed|
|Versions VER-1–8,18|Running version, checking, current, offline, available, toast, retry|Status text, progress, check again, update|Mock delays and version progression|Chrome offline, failure and success, toast action reviewed|
|Shell SW-1–13, VER-14–16|Offline cache, refresh and localized install metadata|Local bundle, simulated version state|File operation, no worker or real manifest|Chrome file launch, platform exclusions documented|
|Library creation and reading|Extension|Save named snapshot or start new, open as copy|20 seeded local records|Chrome save, new and search, opening for edit|
|Edit and duplicate|Extension|Record actions, explicit save changes or copy|Replace by ID or assign new ID|Chrome edit, save and duplicate|
|Delete and bulk|Extension|Context action or page selection with confirmation|Remove selected IDs|Chrome single and bulk deletion|
|Search, filter, sort, pages|Extension|Name query, calculator filter, order and six per page|Local derived list|Chrome search, filter, sort, next/previous, empty|
|Review tooling|Extension|Hidden dialog, system samples, rationale, parity, scenarios|Local controls|Chrome showcase tabs, states and reset, text panels reviewed|

An invalid draft has no last valid result on cold start. A corrective message is shown until it is valid. Saved scenarios remain separate from the compatible calculator backup. There is no source authorization, account lifecycle, remote synchronization or third-party integration to reproduce.
