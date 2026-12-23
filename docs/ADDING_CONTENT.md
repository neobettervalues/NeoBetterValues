# Adding content

## A new ideology
1. In `data.js`, add an entry inside the `ideologies` object (copy a nearby one). Give it a `group` that exists in `ideologyGroups`, a `color`, and a value (or list of values) for each category it defines. Use only value ids from `categoryValues`.
2. In `translations.js`, add `"Name": "description"` to the English `descriptions` block, and optionally a translated name in each other language's `ideologies` block.
3. Run `node tools/validate.js`.

## A new value
1. Add its id to the right category in `categoryValues` (or to the `addedValues` block at the end of `data.js`, which also takes subcategory and source entries).
2. Put it in a subcategory group (`subCategories`) so partial matching works.
3. Add an icon at `icons/<category>/<id>.svg` (png needs an entry in `valueIconExtensions`).
4. Add `iconSources[id]` as a link to the idea behind the icon (never "ai"); use `iconCredits` to name a person.
5. Add the name (all five languages if possible) to `translations.js` `values`, and a description to the English `descriptions`.
6. Make it reachable: add an option leading to the id in `questions_tree.json` (give the text in all five languages).
7. Give it to the ideologies that hold it, then run `node tools/validate.js`.

## Conventions
- Supplied artwork is never redrawn; replace it only when the project owner asks.
- Icon sources are links to the concept (usually Wikipedia) or a named credit.
- Ideology descriptions are short and factual; a few are intentionally exactly as the owner supplied them.
