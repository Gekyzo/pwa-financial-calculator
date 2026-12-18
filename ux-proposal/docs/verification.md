# Verification report

Tested locally with Node 22 and isolated headless Chrome 152. No original tracked files changed. The original workspace already contained an untracked AGENTS.md.

## Evidence

* 93 focused source tests passed with `node --experimental-test-isolation=none --test tests/{loan,deposit,savings,salary,interest,inputs,number,calculators,whatsnew}.test.js` from the repository root.
* A separate Node comparison loaded the standalone domain snapshot and compared complete results, errors and schedules against source calculate with strict deep equality. Across all five calculators, every choice combination and ES/GB/US formats, 1,206 comparisons matched. Each field was varied independently using zero, 1.5, max, min, max plus one, blank, nonnumeric, malformed grouping and 42.3, or an unknown selection for choice fields.
* Ran file-based browser journeys with DOM inputs, click handlers, select changes, generated File objects and confirmed dialogs. The matrix records individual coverage. One module toggle initially left a stale tab. Recomputing visible routes on changes fixed the defect and the replay passed. No uncaught browser errors were reported in the final checks.
* Checked all seven routes for document overflow at 320 × 720 and 768 × 1024, including comparison mode. Inspected loan layouts at desktop 1280 and 1440 widths and phone 375 and 390 widths. Checked Spanish dark mode and left-hand controls during iteration. After moving mobile results first, inspected the 390 × 844 phone rendering. Reload retained the Spanish language, formatted 70.000 and raw invalid term.
* Test data was local. Export interception read a browser-created blob. File import used synthetic files and confirmations were accepted programmatically. No production service was queried.

## Remaining limits

This is browser smoke testing and formula equivalence, not WCAG certification, independent payroll validation or user research. Real touchscreen gesture arbitration, screen readers, full keyboard traversal, OS prompts and downloads, browser-specific storage policies, timeouts, reduced-motion rendering, extreme zoom, Safari and Firefox remain unverified. Width assertions check document scrolling, not every possible long localized value. Very large figures may wrap and wide tables scroll. The chart provides hover details and a keyboard-accessible table switch. Some conditional branches received code review only, as marked in the matrix. Hosting, cache and install side effects are explicitly excluded in simulated-behaviors.md.
