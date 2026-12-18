# Layout and navigation

Rules of `src/sections.js`, `src/modules.js`, `src/onboarding.js` and the views `nav`, `dust` and
`onboarding` of `src/ui/`.

## Size classes

The header holds calculator tabs and shortcuts to Saved and Settings. It wraps on tablets. At 560px and below, hide the brand and keep the native calculator picker, Saved and Settings in a single row below the scrolling content, above the bottom safe area. The workspace pairs inputs with results above 740px. On smaller screens the headline result precedes the inputs and stays visible on screens at least 660px tall. At all mobile heights the result spans the available width with square corners while the form keeps its side margins. Opening the keyboard can unpin the result without resizing the illustration. When pinned, the result sits flush against the top. The pinned result has an opaque backdrop up to the top of the scroll area, even when invalid input dims the last valid result. The layout respects safe areas, handedness and reduced motion.

## Navigation

- **NAV-1** The sections are `loan`, `deposit`, `savings`, `invest`, `interest`, `salary` and `settings`, in the order of `SECTIONS`. The navigation
  shows one item for each section that is on (MOD-1). The current one has
  `aria-current="page"`, and the document title identifies the view. Saved is an independent library shortcut. Hash routes support direct links and browser history.
- **NAV-2** A horizontal slide of at least 60 px that starts in the header or the content, out of
  a row and of a field, goes to the next section (slide left) or the previous one (slide right).
  It stops at the first and the last section. The content comes in from its side.

## Modules

- **MOD-1** `MODULES` lists the parts that Settings turns off: each calculator, which shows its
  own section. With a module off, its sections leave the navigation, and a view of one of them goes
  to the first section that is on.
- **MOD-2** The modules that are off are a preference of the device under `pwa-financial-calculator.modules`,
  not part of the doc. No module off removes the key.
- **MOD-3** A switch of Modules animates the item of its section: it breaks into dust and its
  place closes, or its place opens and the dust settles (`src/ui/dust.js`). With reduced motion
  the item goes or comes at once.

## Settings

- **SET-1** Settings uses responsive groups, each a `list-group-head` above a `list-group` of
  settings rows, as in pwa-shopping-list: **Backup** (**Export**, **Import**, **Delete all data**), **Preferences**
  (**Language**, **Number and date format**, **Hand**, **Theme**), **Modules** (MOD-1), **App**
  (INS-2) and **Help** (ONB-3), then the version lines (VER-4). A row of Preferences shows its
  current value and a chevron (a format shows its name, with no sample, I18N-7), and a tap on it
  opens the native picker of its select. A row that opens something ends with a chevron.
- **SET-2** **Delete all data** is the last row of Backup, in the colour of danger, with no
  chevron. It asks `reset.confirm`. A yes removes each `localStorage` key of the app,
  `pwa-financial-calculator.*` (`resetAll`), and no key of another app of the origin, then loads the page
  again: the app starts as a new install, with the walkthrough (ONB-1). It has no Undo. When the
  removal fails, `error.resetFailed` shows and nothing else changes. The caches of the worker stay.

## Walkthrough

- **ONB-1** The walkthrough shows at the start of a new install only: no `pwa-financial-calculator.onboarded`
  flag and no stored doc. A storage that cannot be read counts as seen.
- **ONB-2** It has the pages of `PAGES`, each with a drawing, a title and a text. **Next** goes
  forward, **Skip** and Escape close it, a slide or the arrow keys turn a page. The last page has
  **Start** in place of **Next**, and no **Skip**.
- **ONB-3** A close stores the flag. **Show the introduction** in Settings opens it again.

- **ONB-4** The walkthrough uses a centered workspace card with the Compound wordmark above the changing page and progress indicators and actions below it.
