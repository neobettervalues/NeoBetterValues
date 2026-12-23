# NeoBetterValues (v1.4)

An ideology test built on [NeoValues](https://github.com/neomediavalist/neovalues) (CC BY-NC-SA 4.0). It places you on 12 dimensions (the original nine plus Philosophical, Ethical, and Praxis), matches you against 382 ideologies, and ships in five languages (English, Ukrainian, Russian, German, Spanish).

## Features
- **Simple test:** one answer per category, walked through a decision tree.
- **Custom results:** pick any number of values in each category yourself.
- **Values and Ideologies pages** with search; every value page lists the ideologies that hold it; every ideology page lists related ideologies.
- **Results tools:** save as PNG, copy a share link.
- Light and dark themes.

## Run it
It is a static site, so any web server works. From this folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000. (Serve it over http(s); PNG export is blocked when the files are opened directly.) It deploys as-is to Netlify, GitHub Pages, or any static host.

## Layout
| Path | What it is |
|---|---|
| `index.html`, `Instruction.html`, `quiz.html`, `results.html`, `custom.html`, `values.html`, `ideologies.html`, `description.html` | Pages of the simple test and the browsing tools |
| `data.js` | Categories, values, subcategories, ideologies and their requirements, icon sources and credits |
| `questions_tree.json` | The decision tree for each category (five languages) |
| `translations.js` | Interface text, value and ideology names and descriptions |
| `i18n.js`, `theme.js`, `export.js`, `quiz.js` | Language, theme, image export and share links, quiz flow |
| `icons/<category>/<value>.svg` | One icon per value |
| `docs/ADDING_CONTENT.md` | How to add values, ideologies, and icons |
| `tools/validate.js` | Data integrity check (run before every release) |
| `CHANGELOG.md`, `ICON_CREDITS.md` | History and credits |

## Check your changes
```
node tools/validate.js
```
It verifies that every ideology only uses real values, every value is reachable in the quiz, every value has an icon file, name, and description, and that no icon is labeled "AI generated".

## License
CC BY-NC-SA 4.0, like NeoValues. See `LICENSE` and `ICON_CREDITS.md`. The original NeoValues README is kept as `README_NeoValues_original.md`.
