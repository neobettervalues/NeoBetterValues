# Instructions for a Claude Project: NeoBetterValues

Paste this into a Claude Project's instructions, and add the contents of NeoBetterValues.zip as project knowledge (or upload the unzipped folder).

## What this is
NeoBetterValues is a static website (HTML, JS, JSON) that tests political values on 12 dimensions and matches people to ideologies. It is a derivative of NeoValues (CC BY-NC-SA 4.0). Current version: **v1.5**. Read `README.md`, `docs/ADDING_CONTENT.md` and `CHANGELOG.md` first.

## Checks before every delivery
- Run `node tools/validate.js`. It must print `OK: no problems found`. Current state: 12 dimensions, 303 values, 382 ideologies (run tools/validate.js to confirm).
- Test pages in a browser when you can. Serve over http (`python3 -m http.server`); PNG export and some features don't work from file://.
- Deliver the whole project as `NeoBetterValues.zip`, and update `CHANGELOG.md` with what changed.

## Where things live
- `data.js`: categories, values, subcategories, ideologies and their values, icon sources and credits, and the `ideologyMedia` block (flags and figures). Newer additions sit in blocks at the end of the file (`addedValues`, `addedValueGroups`, `addedValueSources`, `addedValueAssociations`, `CORRECTIONS`).
- `questions_tree.json`: the quiz for each category, in five languages. Every value must be reachable from a question.
- `translations.js`: interface text, value and ideology names and descriptions (en, uk, ru, de, es).
- `icons/<category>/<value_id>.svg` (or `.png` where `valueIconExtensions` says so).
- `flags/` and `portraits/`: images for ideology pages.
- `complex.html` has been removed. Custom results (`custom.html`) is the multi-select mode.

## Adding things
- **Value:** add the id to `addedValues` and a group to `addedValueGroups`; add a source link in `addedValueSources`; add names (five languages) and an English description; add a quiz option leading to the id; add an icon; attach it to ideologies through `addedValueAssociations`. Then validate.
- **Ideology:** add an entry to the `ideologies` object with a group that exists, a colour, and values that exist. Add an English description. Then validate.
- **Icons:** one symbol per value, in the existing badge style: black outer edge, white ring, coloured disc, one white glyph. Use Game-icons.net glyphs (CC BY 3.0, credit in `ICON_CREDITS.md`) and choose the simplest silhouette. Never give two values the same glyph. Keep the original artwork for values the owner has marked as good (for example the originals in Stoicism, Epicureanism, Existentialism, Absurdism, Nihilism, Pragmatism, Rationalism, Humanism, Materialism, Idealism and Empiricism, and the six original praxis values), and only redraw other icons when asked. Icon sources are links to the concept, never "AI generated".
- **Flags and figures on ideology pages:** each entry in `ideologyMedia` (in `data.js`) has a `flag` path, which should be an image in `flags/`, and a `figure` with `name`, `note` (one short factual sentence), `link` (a Wikipedia URL) and `portrait` (a path in `portraits/`, or `null` to show initials). Only add flags for ideologies with a historic background; draw simple flags as SVG, and check any complex flag or emblem against a web source before drawing it. Use only portraits the owner has supplied or that are public domain or licensed for reuse; never download or copy images from search results.

## Current features (v1.5)
- Main menu: Start (simple test), Custom results (several values per category, shown with a count badge), Values, Ideologies, and a Discord button. Version badge v1.5.
- Results: "No exact match" lets the person name their ideology; the name appears on screen and in exports. Save as image exports a screenshot of the results (top) and the chosen values, in the site's current theme; share links are available.
- Values and Ideologies pages have search. Value pages list the ideologies that hold the value; ideology pages list related ideologies and, where `ideologyMedia` has an entry, the flag and figure.
- Christmas touches only: a candy-cane strip across the top of every page and a Santa hat on the menu logo. Normal colours, no snow.

## Standing decisions
- Use "v1.5" for the version everywhere. Don't use other version numbers.
- The old Change log, License, Contact, Other tests, GitHub and Support (donate to Ukraine) buttons stay off the main menu.
- The Marxist group holds only Marxist currents. Nationalist or market-reform variants belong in other groups.
- Counter-economics exists only as a Praxis value.
- Slavery System is an economic value attached to capitalist ideologies.
- Representative democracy is split into Parliamentary, Presidential and Semi-presidential.
- Hierarchical Communism is now called Proprietary Corporatism. Its icon is the original PNG from the first upload; don't replace it.
- Post-Structuralism is an ideology, not a value.
- Some ideology descriptions are exactly as the owner wrote them; don't elaborate on them.
- Hungarism's flag is the owner's supplied image (`flags/hungarism.jpg`). Its figure's portrait is not yet supplied.


## Results (v1.5)
- The biggest clashes list (`clashes.js`): a clash is a conflict between values the project marks as incompatible (`incompatibleSubCategories` in `data.js`). Ideologies compared on fewer than four dimensions are not ranked.
- Keep the test serious: no joke ideologies, joke values or easter eggs.

## Export (v1.5)
- 'Save as image' captures the page with `vendor/html-to-image.js` (MIT, see `vendor/LICENSE-html-to-image.txt`). Keep the element ids `label`, `secondary-label` and `results-container` on the results page, since the capture uses them.

## Themes (v1.5)
- Palettes live in `theme.js` (the `THEMES` list). Each palette sets the colour variables; `scheme` decides the sun/moon icon. Add a palette there, not in CSS.
- The named-result colour swatches are in `results.html` (a curated list, so labels stay readable with white text).

## Version 1.5 look
- The 1.5 look is in `v15.css`. It applies only when the html element has the `v15` class, which `theme.js` adds from 26 December. Keep the layout; change visuals only in v15.css.

## Change log page
- `changelog.html` is generated from `CHANGELOG.md`: remove dates from headings, replace the word 'rework' with 'update', and keep the same section order. Rebuild it whenever CHANGELOG.md changes.
