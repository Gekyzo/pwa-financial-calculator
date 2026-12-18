# Choosing a workspace

Design hypotheses for people checking an offer or adjusting a household budget, inferred from the workflows. No interviews or field measurements were conducted.

|Direction|Visual and interaction model|Benefits and cost|
|---|---|---|
|Ledger|Dense ruled rows, monospace figures, navy and white reversed to ink and ice at night. Persistent rail with editable cells.|Fast keyboard scanning for experts. Small targets and ambiguous editable values on phones.|
|Guided interview|One large question per page, serif headings, warm paper and coral or charcoal and peach. Stepper, bottom actions and final receipt.|Friendly explanations for a first estimate. Repeating steps slows rate comparisons and hides consequences.|
|Illustrated workspace, selected|Geist numerals, evergreen ink, mint and amber on mist or deep spruce. Direct icon tabs, parallel input and result panels, medium density, slim range controls and yearly detail below.|Keeps cause and effect visible while exploring alternatives. Requires a single-column fallback and exact text entry beyond slider limits.|

The main number gets first visual priority. A landscape anchors the result without encoding data. The adjacent legend names and quantifies the cost split. Chart and table answer different questions about the same annual rows. A local library makes alternatives retrievable without disturbing the current draft until opened. Phones use a compact calculator selector, stacked panels and a scrollable table. Test whether users can find the cost of a longer term, switch the unknown, and recover a previous scenario without instruction.

## Implementation guide

The diagram-free component reference is in Prototype review → Design system. The same CSS classes drive the samples and application. Use --page and --paper for backgrounds, --ink and --sub for reading, --action and --on for primary controls, --accent and --gold for figures, --danger for errors. Pair color with text or position. Geist uses 13/15/19 px supporting, body and section sizes with a fluid 25–34 px page title, compact 23 px override and larger result numerals. Spacing follows a 4 px rhythm, with 9 px controls and 16 px panels. Shadows separate overlays from surfaces. Icons use a shared 24-unit stroke grid.

At 1080 px navigation tightens, at 900 it wraps, at 740 the main figure moves above the form, and at 560 a selector replaces tabs. Taller phones keep the answer visible while scrolling through inputs. A 400 px adjustment wraps long action rows. Tables scroll within their region. Movement is brief (160 ms) and disabled with reduced motion. Keyboard focus uses a 3 px outline. Native controls, dialog focus management, live results, associated errors, current links and pressed states support non-pointer use. The visual chart has a table alternative.
