# Simulation boundaries

Calculations, chart data, local persistence, JSON serialization, file reading, browser history and locale conversion execute in the browser. Seed data includes offers across five calculators, zero interest, 12 and 14 payments, multiple solve modes and compounding choices. A saved record holds a unique ID, name, calculator, exact field texts and source format. Results are derived again in the active format. Search and sorting operate on those local records.

The original product has no backend. No credentials, permissions, cloud replicas or role changes are invented. The review panel is English-language evaluation tooling.

|Review choice|Effect|
|---|---|
|Normal|Returns to the live local dataset and saves current in-memory edits.|
|Loading / Read error|Holds the library request in a dialog for inspection. Finish or retry opens Saved.|
|Empty library|Masks saved rows temporarily. Saving exits this preview.|
|Storage unavailable|Rejects writes, keeps edits in memory and shows a warning. A reload before returning to Normal loses those edits.|
|Offline|Simulates a failed version check while calculation remains available. The file bundle itself works offline.|
|Update available / Update fails|Stages 0.1.13 against fictional 0.1.14. A 700 ms check and roughly one second refresh stand in for deployment. Success uses the repository's unreleased notes as sample content and advances seen state on dismissal. Failure leaves retry available.|
|Install available|Restores a mock prompt in Settings. Accepting or declining hides the offer.|
|New device|Replays the walkthrough without erasing drafts. Use Settings deletion for a clean device.|
|Reset demonstration data|After confirmation restores default preferences, values, library, simulated version and install offer.|

No service worker is registered. Browser install UI, OS shortcuts, manifest translation, storage persistence grants, background cache replacement, stale-while-revalidate timing, server timeouts, uninstall and deployment are represented by local states or omitted platform side effects. HTTP hosting alone does not guarantee offline reload. No real installation, updates, or network failures are triggered.
