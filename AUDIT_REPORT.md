# NeoBetterValues audit report (v1.4)

## Tests performed
- Asset references: every `src` and `href` to a local file in every HTML page resolves. Result: 0 missing.
- JavaScript syntax: every `.js` file in the project and `vendor/` passes `node --check`.
- JSON: every `.json` file parses.
- Duplicate element IDs: none on any page.
- Data validation (`tools/validate.js`): 12 dimensions, 303 values, 382 ideologies. Every ideology value resolves, every value is reachable from a quiz question, and every value has an icon, an English name and an English description.
- Ideology names: checked within the ideologies object for exact and near-duplicate names (none found).
- Version labels: all current pages and documents say v1.4.
- Translations: all five languages have the same interface keys.
- Browser smoke test (Chromium, headless): every page loads without a JavaScript error at 1280px and 375px width. Quiz, results, custom results, values, ideologies, stats and compare were exercised.
- Phone overflow: checked at 375px on every page; `support.html` overflowed by 16px and is fixed.
- Keyboard shortcuts, value search, Stats page, copy-as-text, retake, print, surprise-me, theme cycling, colour swatches and export: each tested in the browser in an earlier round.

## Fixed in this round
- `support.html` overflowed horizontally on phones because of long unbroken links. Links now break within their boxes.
- Three interface messages (`noResultsYet`, `incompleteResults`, `blackSheepNote`) had no translations outside English. They are now translated in Ukrainian, Russian, German and Spanish.
- README said 364 ideologies; now 382.
- The project instructions said 327 values and 372 ideologies; now 303 and 382.

## Remaining issues (not fixed)
- **Value names and descriptions:** 30 newer values have English-only names and descriptions in Ukrainian, Russian, German and Spanish. They show in English. A translation pass is needed.
- **Icon audit:** only existence and reference checks were done. Visual consistency of all icons, and whether each icon matches its concept, was not reviewed.
- **Ideology description audit:** not done in depth. Reviewing whether each of the 382 descriptions distinguishes its ideology from neighbours needs a human editor.
- **Methodology:** the quiz tree and scoring were checked for reachability and valid endpoints. Scoring logic was not re-derived, and no methodological changes were made.
- **Changelog history:** older changelog entries still show earlier counts. They are history, so they were left as written.
- **Development report:** `NEOBETTERVALUES_DEVELOPMENT_REPORT.md` comes from the original upload and still reports 240 ideologies. It is historical and was not edited.

## Requested but not done
- **Typography and card radii:** a design change that needs your approval before I make it.
- **Theme-selection interface:** the 14 palettes cycle with one button. A proper picker is not built yet.
- **Seasonal styling toggle:** `xmas.css` is still always loaded. A switch to turn it off was not added.
- **Cross-page theme test:** the 14 palettes were tested on the results page and the cycling button, not on every page.
- **Accessibility audit:** not performed (keyboard focus order, screen-reader labels, contrast ratios).
- **Performance and memory review:** not performed.
- **GitHub Pages deployment:** not tested. The site uses only relative paths, so it should work, but this has not been confirmed on GitHub.

## Ideology name check
- Checked within the ideologies object only: 382 entries, no exact duplicates, no near-duplicates (names that match ignoring case and punctuation).
