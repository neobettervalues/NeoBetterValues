# NeoBetterValues change log

NeoBetterValues is a derivative of [NeoValues](https://github.com/neomediavalist/neovalues) (CC BY-NC-SA 4.0). This log covers everything changed from the NeoBetterValues build that was first uploaded (the "color-icons" zip) up to the current v1.4. Dates are approximate: they follow the days the project notes were saved, so each section covers a working session.

## At a glance (uploaded build -> now)

| | Uploaded build | Now |
|---|---|---|
| Dimensions | 12 | 12 |
| Values (all categories) | 186 | 288 |
| Ideologies | 240 | 364 |
| Philosophical values | 11 | 52 |
| Ethical values | 16 | 27 |
| Praxis values | 6 | 24 |
| Values in the original nine categories | 157 | 185 |
| Test modes | 1 (simple) | 2 (simple + complex) |
| Files (mostly icons) | 222 | 330 |

## What is different from NeoValues

Already true in the uploaded build: three extra dimensions on top of NeoValues' nine (Philosophical, Ethical, Praxis), colored badge icons, and five interface languages.

Added since then:

- **Complex test (new):** a second quiz that lets you give several answers per category (like HyperValues), with its own results page. The original simple test is untouched.
- **Results tools:** export your result as a PNG, copy a share link, and open shared results.
- **Exploration tools:** click any value to see every ideology that holds it, related ideologies on each ideology page, and search on the Values and Ideologies pages.
- **Reworked main menu** with live counts, a v1.4 badge, and a Discord button.
- **Many more values and ideologies**, with icons that cite their source (a reference for the idea behind each glyph, or a named credit).
- **Marxist-group rework** so the group only contains Marxist currents.
- **Corrected data:** several broken or unreachable entries were fixed (listed below).

## v1.4 (December 12, 2026 and the following sessions)

**Complex test (multi-answer mode)**
- New pages `complex.html`, `complex-results.html`, and scripts `complex.js`, `complex-match.js`. Linked from a "Complex test" card on the main menu.
- Walks the same question tree as the simple test; after each answer you can add another position in the same category (already-picked positions are hidden), skip a category, or go back.
- Scoring reuses the simple test's subcategory similarity and incompatibility rules and adds a coverage term; picking an ideology's full profile ranks it first for all but five (deliberately down-weighted) ideologies.
- Results show the best match, the closest alternative, the top 12 with percentages, and every position you picked; PNG export and share links work here too.

**Icons**
- 105 of the icons I had generated were redrawn with detailed, historically grounded imagery from Game-icons.net (CC BY 3.0, credited in `ICON_CREDITS.md`) instead of one repeating glyph: for example Hegelianism (owl of Minerva), Entryism (Trojan horse), Cynicism (Diogenes' lantern), Puritanism (pilgrim hat), Boycott (Montgomery bus), Nietzscheanism (eagle). Badge styles were kept.
- The Traditional Progressivism icon is credited to @k.6746 (Discord) on its description page.
- The Technological Meliorism icon is the Crystal Palace (Great Exhibition, 1851).

**Values**
- New technology value, Technological Meliorism: steady, practical technological progress in methods, safety, living conditions, and lifestyle.

**Ideologies**
- Removed Post-left.
- Added: Anarcho-Nihilism, Deleuzianism, Foucauldianism, Ontological Anarchism, Structural Marxism, Post-Operaismo, Agonistic Democracy, Posthuman Anarchism, Post-Foundationalism, Post-Structuralism, Libidinal Economy, Marxism, Leninism, Marxist Humanism, Critical Theory, Analytical Marxism, Gaddafism, and Fockewulfism (twelve values taken from a submitted custom result). Situationism and Autonomism were already present.
- Marxist group rework: Dengism and Cyber-Communism moved to Socialist, Juche moved to Third Position, Council Communism moved into Marxist, and Third Worldism was rewritten as a Marxist current (Maoism-Third Worldism and dependency theory) with a new Gaddafism entry for the nationalist "Third International Theory" it had been drifting toward.

**Earlier in v1.4 (version bump)**
- Discord button on the main menu (https://discord.gg/BMCMkN4qNA); version badge reads v1.4.
- New ideology Existentialist Accelerationism.
- Clicking a value opens its description page, which now lists the ideologies that hold it; ideology pages list related ideologies.
- "Save as image" (PNG), "Copy share link", and search boxes on the Values and Ideologies pages.

## v1.4 (December 9-12, 2026)
- Reworked main menu: hero, live counts, Start button, and cards for Custom results, Values, and Ideologies, using the existing theme, fonts, and corner theme toggle.
- 29 values added to the original nine categories (Islamic Economics, Gift Economy, Energy Accounting, Stakeholder Capitalism; Wealth Tax, Basic Income Dividend, Sovereign Wealth Fund; Libertinism, Puritanism, Folk Traditionalism; Epistocracy, Kritarchy, Elective Monarchy, Participatory Democracy; Constitutional Patriotism, Localism, Assimilationism; Non-Alignment, Collective Security, Autarky; Appropriate Technology, Open-Source Commons, Degrowth; Rehabilitationism, Harm Reduction, Zero Tolerance; City-State, Bioregionalism, Supranational Union), each reachable through a "more specific" quiz option.
- 35 ideologies added, including Islamic Socialism, Degrowth, Seasteading, Charter Cities, Epistocracy, Swadeshi, Localism, and World Federalism.
- Slavery System (economics) added with a shackles icon; Futurism (culture) added with the supplied dagger-and-oak icon and description.
- Counter-economics was removed from Economics and now exists only as a Praxis value.
- Fascist-era profile corrections: Italian Fascism gained Alternative Modernism and Regimentalism; National-Socialism gained Alternative Modernism; Sansepolcrismo was reworked (Alternative Modernism + Futurism, Romantic Nationalism, Social Corporatism); Juche and Stalinism have no cultural value, and Juche gained Totalism. Descriptions now name the terms used in each doctrine and anthem.
- Alternative Modernism keeps its original ouroboros icon; the Supranational Union icon is now the European circle of stars.
- Hierarchical Communism returned to the original artwork; Collective Distribution uses the supplied hammer and sickle fitted inside a circle.

## v1.4 build work (December 3-6, 2026)
- **Main screen:** removed the Change log, License, Contact, Other tests, Discord, GitHub, and Support (donate to Ukraine) buttons.
- **Ideologies:** Landianism replaced by Xenocapitalism (early Nick Land) and Dark Enlightenment (later Nick Land); added Defensive Accelerationism, Techno-Optimism, Xenofeminism, Fully Automated Luxury Communism, Network State, Singularitarianism, Marxist Accelerationism, Stoic Accelerationism, and Paradise Engineering; later 61 more (including Siegeism with no philosophical, ethical, or praxis values, and many movement and thinker entries).
- **Philosophical values (11 to 52):** Kantianism, Nietzscheanism, German Idealism, Actual Idealism, Spinozism, Machiavellianism, Hegelianism, Rousseauianism, Platonism / Neo-Platonism, Aristotelianism, Fichteanism, Cynicism, Relativism, Solipsism, Fatalism, Determinism, Skepticism, Confucianism, Daoism, Legalism, Thomism, Hobbesianism, Lockeanism, Positivism, Phenomenology, Dialectical Materialism, Transcendentalism, Objectivism, Stirnerism, Pantheism, Buddhism, Mohism, Ubuntu, Pessimism, Perennialism, Personalism, Gnosticism, Naturalism, Cartesianism, Humeanism, Burkeanism; each has an icon, translated name, description, quiz path, and matching ideologies. Existentialism and Absurdism, previously held by no ideology, were assigned.
- **Ethical values (16 to 27):** Contractualism, Care Ethics, Divine Command Ethics, Natural Law, Eudaimonism, Natural Rights, Ecocentrism, Authenticity Ethics, Nonviolence, Moral Sentimentalism, Honor Ethics; the twelve placeholder ethical icons were redrawn.
- **Praxis values (6 to 24):** Civil Disobedience, Guerrilla Struggle, Community Organizing, Entryism, Metapolitics, Prefigurative Politics, Mutual Aid, Trade Unionism, Secession and Exit, Coup d'Etat, Populist Mobilization, Acceleration Strategy, Strategic Withdrawal, Restorationism, Mass Party Building, Popular Education, Agitation and Propaganda, Boycott and Divestment; 298 ideologies were reassigned a more accurate praxis because six values were too few.
- **Icons:** all "AI generated" labels removed and replaced with links to the idea behind each glyph; twenty older icons that carried the label were remade; every generated icon was restyled toward the look of the original artwork.
- **Quiz:** a Traditional Progressivism option was added to the culture question so every value is reachable; new branches for the philosophical, ethical, and praxis values.

## Fixes
- Russian Imperial Cult had a mistyped taxation value (letter case) that made it unreachable.
- Libertarianism listed an ethical value under philosophical values.
- Fair Tax and Traditional Progressivism, which no ideology previously held, were assigned.
- A stale quiz node and legacy value left over from counter-economics were removed.

## Known limits
- Value icons for the original nine categories that I did not create are unchanged; I could not compare against the live NeoValues site's current value list.
- PNG export needs the site served over http(s); opened as a local file the browser blocks it.
- Only the English text is complete for descriptions of the newest values; names are translated in all five languages and fall back to English where a translation is missing.

## v1.4 (latest)
- Complex test removed. Custom results allows several values per category (multi-select).
- Export is a screenshot of the results (top) and the chosen values, in the site's own theme, last row centred.

## v1.4 (latest, continued)
- Start card text changed to 'Take the full test and get your ideology.'
- Slavery System added as an economic value to every capitalist ideology.
- Seven invented, speculative ideologies added (clearly marked as invented in their descriptions).
- Christmas theme reduced to a candy-cane strip and a Santa hat on the logo; the site's normal colours are back; snowfall removed.
- Post-Structuralism is an ideology (already so).

## Icon redraw (philosophy, praxis and named values)
- Redrew the 41 added philosophical icons and the 18 added praxis icons in a simpler style: one bold symbol on a solid disc with a black and white ring. The 11 original philosophy icons and 6 original praxis icons were kept.
- Redrew Technological Meliorism, Appropriate Technology, Constitutional Patriotism, Localism, Participatory Democracy, Folk Traditionalism and Libertinism.

## Rename
- The economic value Hierarchical Communism is now Proprietary Corporatism (the name used by Ugo Spirito). Its quiz option, ideology links, icon files and icon link moved with it.

## Flags and figures (v1.4)
- Added flags for historic movements where the design is well documented (for example Gaullism, Sandinismo, Juche, Gaddafism, Sankarism, Italian Fascism, National-Socialism) and a public figure with a short factual note and link for each.
- Flags for movements without a documented single flag (for example Cooperativism, Chartism, Syndicalism, and several anarchist and Marxist currents) were left out rather than invented. Those pages show the figure only.
- Portraits are not yet supplied; figures show initials.

## Flags and figures removed; comparison added (v1.4)
- Removed the flag and public figure panels from ideology pages, along with their flag images.
- Added a Compare page (`compare.html`) that puts two ideologies side by side across the 12 dimensions, showing which dimensions they share a value in. It's linked from the Ideologies page.

## Results map and clashes (v1.4)
- Results now show an unlabelled 2D map with the person placed among all ideologies, and the three biggest clashes as percentages. Positions are precomputed by `tools/build_map.py` from value overlap; the person's place is an approximation.

## Results orbit and leader ideologies (v1.4)
- Replaced the 2D map with a ring-based orbit: ideologies sit on rings by clash with the person (centre = agreement, edge = clash), each group in its own arc, no axes or legend. The earlier map and its precomputed data were removed.
- Added ten leader-based informal labels, each with a short factual description: Lulism, Macronism, Trudeauism, Obamaism, Blairism, Mileism, Bolsonarism, Berlusconism, Kirchnerism, Obradorism. These are informal labels, not formal doctrines.

## Clash measure (v1.4)
- A clash is now a conflict between positions the project already treats as incompatible (the incompatibility rules in data.js), not any difference in values. Compatible but different positions no longer count, so typical clashes are moderate and 100% is rare. Ideologies compared on fewer than 4 dimensions are not placed or ranked.
- Clash labels sit beside their dots on the orbit; the four closest ideologies are labelled.

## Satirical values and results pulse (v1.4)
- The satirical and fringe values are no longer a separate 'unusual' branch. They sit in the ordinary questions alongside everything else, and their descriptions use the same neutral wording as the rest.
- The ring chart (orbit) was removed. Results now show an ideology pulse: a trace across the 12 dimensions showing how your answers sit against your closest ideology, with no labels. You can choose whether to include it in the exported image.
- The biggest clashes list stays, as before.

## Joke ideologies and Easter egg (v1.4)
- Added 33 absurd joke ideologies in the Dystopian group, one for each satirical value. Each is clearly fictional. Nihilocracy has no ideology entry.
- Easter egg: a result that includes Nihilocracy shows a small hidden card, 'Holy Nihilism', on the results page. It is not in the ideology list.
- Reworded the 34 satirical answers as plain statements of each position.

## Pulse removed; Holy Nihilism as a result (v1.4)
- Removed the ideology pulse and its export option.
- A result that includes Nihilocracy is now shown as 'Holy Nihilism' (replacing the result label). It is hidden from the Ideologies list and search and has no description page.

## Humour removed (v1.4)
- Removed the 33 joke ideologies and the Holy Nihilism result.
- Removed joke and personality-trait values (Goblinism, Memeocracy, Ratocracy, Dumbocracy, Shitpostism, Fartism, Skibidiism, Yappism, Clownarchism, Bananarchy, Cringeism, Gluttonism, Egomania, Idiocracy, Pornocracy, Nihilocracy, Fetishism, Anarcho-fascism, Narcissism, Voyeurism, Sybaritism, Opportunism, Degeneracy, Pseudocracy), with their quiz options, descriptions and icons.
- Kept the values that describe political, economic or philosophical positions: Kleptocracy, Plutocracy, Technofeudalism, Hyperconsumerism, Kakistocracy, Gerontocracy, Social Darwinism, Obscurantism, Dilettantism, Dynastic Loyalty.

## Export is a screenshot (v1.4)
- Save as image now captures the page itself (the result label, then the chosen values, centred as on screen) using the bundled MIT-licensed html-to-image library in `vendor/`. The 'Name your ideology' box and buttons are not included. The old drawn export remains as a fallback.

## More small additions (v1.4)
- Ideologies page: 'Surprise me' opens a random ideology's page.
- Results page: 'Print results' opens the print dialog; the print style hides the buttons.

## Themes and colour choice (v1.4)
- The theme button now cycles through 14 palettes (Classic dark and light, Ocean, Forest, Sunset, Midnight, Coffee, Slate, Cherry, Sand, Mint, Lavender, Paper, Harvest). The choice is remembered.
- The 'Name your ideology' box has ten colour swatches that set the result's colour, also on the exported image.

## Batch 1 of small features (v1.4)
- Quiz: keyboard shortcuts (1-9 choose, arrow keys move, Backspace goes back).
- Quiz: value search within the current question's category; choosing a result moves straight to that value.
- New Stats page (linked from Values): values and ideologies per dimension, and ideologies per group.

## Repository audit (v1.4)
- Fixed horizontal overflow on phones on the support page.
- Translated three interface messages into Ukrainian, Russian, German and Spanish.
- Corrected the ideology count in the README (382) and the counts in the project instructions (303 values, 382 ideologies).
- Added AUDIT_REPORT.md listing tests run, fixes, and what was not done.

## Italian Fascism
- Added Proprietary Corporatism to Italian Fascism's economic values.

## Export fix (v1.4)
- The exported image now includes the result label (showing your ideology name if you typed one), the next-closest line, and the chosen values, as on screen. The export moves the real elements into a capture box and back, instead of copying them, which fixed the label and next-closest line disappearing.

## Private compass (v1.4)
- New compass.html, linked from the results page. Shows a dot for your position on two axes (economics across, authority and social control up and down), your three biggest clashes, the closest ideology, a closest public figure (57 figures, 1848 to the present), and up to two book suggestions.
- Private: nothing is stored or sent, and the compass is not part of the exported image.
- Scores for values are judgements, in compass-data.js. Book suggestions were written from memory and should be checked before publication.

## Seasonal and cleanup (v1.4)
- Removed the Santa hat from the menu logo. The candy-cane strip stays.
- Falling snow is back on every page (xmas.js), and is turned off for users who prefer reduced motion.
- Removed the 'Name your ideology' box and its colour swatches from the results page.
- Removed the 'Search values in this question' box from the quiz. Keyboard shortcuts still work.

## Export layout (v1.4)
- The exported image is portrait (720 px wide). It starts with the NeoBetterValues title, then the result label, the next-closest line, and the values in three columns.

## Private compass removed (v1.4)
- Removed compass.html, compass.js, compass-data.js and the 'Private compass' button on the results page.

## Naming and clash cards (v1.4)
- Restored the 'Name your ideology' box under 'No exact match'. The typed name becomes the result label and the export title, and it is kept for that result.
- The biggest clashes are shown as cards, each with a percentage bar.

## Custom mode (v1.4)
- Custom results (custom mode) works again and is easier to use: each category is a collapsible section with its values as tap-to-select chips, and any number can be chosen per category. This replaces the circle-and-dropdown layout.
- Custom exports show the chosen values as a grid under the NeoBetterValues title.

## Custom mode layout fix (v1.4)
- Custom sections stack in one column on phones and desktop (the results container's grid rules were overriding the layout).
- Selected chips are clearly highlighted; a global button hover rule had been turning them white.

## Layout fixes (v1.4)
- Links and long labels no longer break in the middle of a word on phones.
- The falling snow now sits behind the text, so it no longer covers words.

## Export (v1.4)
- Custom mode exports use the original drawn image again.
- Normal mode exports are the screenshot, with the values in four columns. The column count is set by SCREENSHOT_COLUMNS in export.js.

## Christmas message (v1.4)
- A 'Merry Christmas' line on the main menu, under the tagline, translated into all five languages.

## Social orders, elective dictatorship, result history, poop language and export (v1.4)
- New authority value: Elective Dictatorship.
- New social-control values: Managerialism (defined as social order maintained through centralized executive management rather than democratic participation), Natural Hierarchy, and Corporate Order. Attached to Dark Enlightenment, Yarvinism and American Technocracy where they fit.
- Elective Dictatorship attached to Chavismo and Putinism.
- Result history: each finished quiz is saved on this device. The Result history page lists the date, closest ideology and biggest clash, and can reopen or delete a result. It is linked from the results page.
- Poop language: a hidden Easter egg. Click the Merry Christmas line on the menu five times to unlock 'Poop' in the language menu.
- Every export now uses the same drawn image as custom mode.

## Export header and custom naming (v1.4)
- The exported image shows the NeoBetterValues title and version at the top, and a link to the main menu at the bottom.
- Custom mode has a Name your ideology box. The typed name is the title of the custom export and is kept on this device.

## Ideology finder and Christmas timer (v1.4)
- New main-menu card: Ideology finder. Choose any values by category and see the ideologies that hold them, ranked by how many you matched; each opens its description page.
- Christmas decorations (snowflakes and candy-cane strip) show from 1 to 25 December and switch off from 26 December. The dates are set in xmas.js.

## Atlas and poop language timing (v1.4)
- Ideology finder replaced by the Atlas: every ideology in a tile map by group, with a value filter that highlights the ideologies holding the chosen values. Each tile opens its description page. Linked from the main menu.
- The Merry Christmas line shows only during the season (1 to 25 December).
- The poop language is an Easter egg before 26 December: five clicks on the title (any time) or on the Merry Christmas line (during the season). From 26 December it is a normal language in the language menu.

## Atlas rebuilt as a chart (v1.4)
- The Atlas is a two-axis chart in the site's style: economics across (state-led to market-led), authority and social control up and down (open to authoritarian). Positions come from the scores in atlas-data.js.
- Dystopian ideologies and fascist or Ingsoc-style ideologies sit beyond the frame, in a row above it.
- Search finds an ideology; value chips highlight the ideologies that hold the chosen values. Tap a dot to open its description.
- Ideologies whose values have no score are not placed; the chart says how many.

## Atlas zoom and accessibility (v1.4)
- The chart is larger (square, filling the page width up to 720px) and sits within the page's content width.
- Zoom with + and - buttons, the mouse wheel, or the + - 0 keys. Drag or use the arrow keys to move around.
- Every dot is a labelled, keyboard-focusable link. A 'Read the list instead' section gives all placed ideologies as text.
- Labels stay inside the chart; highlighted ideologies are larger and labelled.

## Atlas cleanup (v1.4)
- Tidier layout: search and zoom on one row, the chart, then the value highlight and the full list in collapsible panels.
- Labels appear only for highlighted ideologies, and any label that would overlap another is left out (the full list still names it).
- The result summary is announced to screen readers (live region). Dot outlines are stronger so they show against the background.

## Atlas spacing (v1.4)
- Removed the empty space above the Atlas chart and moved the beyond-the-lines row close to the frame, so the chart reads as one piece.

## Atlas overview (v1.4)
- Selecting an ideology on the Atlas (a dot or an entry in the list) shows a short overview under the chart: name, group, description and values, with a link to the full page. It no longer opens a new page.
- Dots and overview are keyboard-operable (Tab to a dot, Enter or Space to select).

## Atlas placements (v1.4)
- Slavery System is no longer counted in the economic score, so it no longer pulls capitalist ideologies to the right.
- Main movements can now have a set placement (ATLAS_OVERRIDE in atlas-data.js) that replaces the average of their values. Added for Marxism, Leninism, Stalinism, Social Democracy, Italian Fascism, National-Socialism, Anarcho-Communism, Anarcho-Capitalism, Thatcherism, Reaganism, Gaullism, Chavismo, Peronism and others. These are judgements and should be checked.

## Atlas removed (v1.4)
- Removed the Atlas page (atlas.html, atlas-data.js), its main-menu card and its styles.

## Export footer (v1.4)
- The export footer shows only the site address, without the words 'Main menu'.

## More nationalisms (v1.4)
- New nation values: Liberal Nationalism, Regional Nationalism and Linguistic Nationalism. Each has its own icon: the same flag as civic nationalism, with the disc, ring and flag recoloured together. Each is an answer on the nation question.
- Ethnic nationalism is unchanged.

## Ultra and mild nationalisms; quiz wording (v1.4)
- New nation values: Ultra Nationalism (black disc, red flag and ring), Patriotic Nationalism and Economic Nationalism, each with a recoloured civic nationalism flag icon. They are answers on the nation question.
- The seven newest quiz answers that were only names are now descriptions of the position (elective dictatorship, liberal, regional and linguistic nationalism, managerialism, natural hierarchy, corporate order).

## More nationalism types (v1.4)
- New nation values: State Nationalism, Heritage Nationalism and Green Nationalism, each with a recoloured civic nationalism flag icon, as answers on the nation question.

## Version 1.5
- Version label is 1.5 everywhere the site shows a version, including exports.

## Change log page
- A Change log button on the main menu opens a page that lists every change, without dates. The page is generated from this file, so it must be rebuilt when this file changes.

## Nationalism forms and ideology links (v1.5)
- Every value is now held by at least one ideology. Nineteen values that had none (including the newer nationalisms, Kleptocracy, Plutocracy, Technofeudalism, Hyperconsumerism, Kakistocracy, Gerontocracy, Dynastic Loyalty, Obscurantism, Dilettantism and Social Darwinism) gained an ideology each, with a short description and a profile of existing values.
- The nation question's nationalism forms are grouped under one sub-question, 'Which form of national identity fits you best?', and every answer there is a description of the position.
- Custom mode lists the new values automatically, and choosing one exports as before.

## Results history match and futurisms (v1.5)
- The result history now uses the same matching as the results page, so a saved result shows the same result and next-closest match as opening it. The matching moved to matcher.js, which both pages use.
- Yarvinism, Dark Enlightenment and Aristocratic Cameralism gained State Enterprise Revenue as a resource value.
- New ideologies: Decelerationist Futurism and Neo Futurism.

## Version 2.0
- The version is 2.0 everywhere the site shows one, including exports.
- Results include a collapsed 'Why this matched' section: for the top match, each answered dimension is marked as shared, related or different.
- Clean-up: the matching logic is shared by the results page and the result history, so they always agree.

## Ideology relationships and audit (v2.0)
- Ideology pages show an 'Internal tensions' note (collapsed): values an ideology holds in the same dimension that the project marks as incompatible.
- An ideology data audit (AUDIT_2.0.md) lists tensions for review, and the seven invented ideologies that share a placeholder description. No data was changed.

## Compatibility grid (v2.0)
- A Compatibility page shows how closely each pair of ideology groups agrees on values, as an average over every pair of ideologies in the two groups. It is linked from the Ideologies page and uses the same measure as the rest of the matching.

## Thinkers (v2.0)
- A Thinkers page with 31 short profiles, each with dates, a one-sentence summary and a link to its value or ideology. Searchable and linked from the Ideologies page.
- Ideology pages show their key thinkers when a profile is tied to them.

## More thinkers and reading order (v2.0)
- 15 more thinker profiles, bringing the total to 46, each linked to a value or ideology.
- Surprise me button on the Thinkers page.
- Ideology pages show 'Where to start': the thinkers tied to the ideology, oldest first.

## Lineage and reading path (v2.0)
- A Lineage page: choose an ideology to see the thinkers behind it, its values, and its nearest ideologies, in three columns. Linked from the Ideologies page.
- The results page shows a collapsed reading path for the top match: its thinkers, oldest first, with a link to its lineage.

## Opposites (v2.0)
- An Opposites page: choose an ideology to see the ideologies that disagree with it most, with the percentage of compared dimensions where their positions conflict (the same incompatibility rule as the clash list). Its layout matches Lineage, and it is linked from the Ideologies page.

## Ideologies, values and saved results (v2.0)
- Added the values Austrian economics, Modern Monetary Theory, Council planning, Cyber-council planning, Command economy and Organic state, each with an icon. Austrian Economics now holds the Austrian economics value.
- Added the ideology Poopism.
- Renamed Eneasism to National Reedification.
- Custom results can be saved to My ideologies with a name. The Ideologies page lists saved ideologies, with Open and Delete.
- The Ideologies page groups its explore links into one Explore panel, with Surprise me beneath it.

## Southern Separatism (v2.0)
- Added the ideology Southern Separatism: regional separatism for a southern region of a larger state, using regional nationalism, confederal organisation and referendum democracy.

## Doctrine builder and Dixieland Separatism (v2.0)
- Renamed Southern Separatism to Dixieland Separatism.
- New Doctrine builder, linked from the menu. Name a doctrine, add an optional summary, and choose values by category. A live preview lists the positions and the closest existing ideologies (compared on at least three dimensions). Save to My ideologies, or export a clean image with the title, summary, values, closest ideologies and the site address.

## Doctrine paths (v2.0)
- The Doctrine builder has two modes. Positions works as before. Path lets you choose a starting point, add steps in order, reorder or remove them, and add an optional note to each step. The last step is the destination.
- Path exports as a clean vertical timeline: start, steps and destination, with notes and the site address.
- A Load example button sets up the path from corporatism through social corporatism and syndicalism to participatory economics.
- Paths are exported as images only; they are not saved to My ideologies.

## Custom mode with paths (v2.0)
- The Doctrine builder is merged into Custom results. Custom results now has a Paths panel: add lanes (one per track of government), name each lane, and add steps from any category. The first step is the start and the last is the destination.
- Custom results has a summary box. The export combines the name, summary, lanes and chosen values: lanes sit side by side, up to four per row, with the values listed below.
- The separate Doctrine builder page now forwards to Custom results, and its menu card is removed.

## Version 2.1
- The version label is 2.1 everywhere the site shows one, including exports.

## Paths on mobile (v2.1)
- The paths panel is easier to use on a phone: lanes appear as tabs with one lane shown at a time, steps are picked from a short category menu and value menu, and each step has larger Up, Down and Remove buttons.

## Features separated (v2.1)
- Custom results is values only again. Its paths panel and summary box are removed, and its export is the value image.
- The Doctrine builder is a separate page again, linked from the menu. It holds the lanes, a name, a summary, and the side-by-side export.

## Doctrine builder guidance (v2.1)
- A short numbered guide at the top of the Doctrine builder, a Load an example button, and a lane ready from the start.
- The Add button names the lane it adds to. Export stays disabled until there is at least one step.
- Name and summary fields are full width on phones.

## Council planning (v2.1)
- Council planning uses the supplied symbol as its icon (red and black wheel with a star).
- Council planning is held by Situationism, Council Communism and Autonomism.
- Its description now reads: council communist economics, with workers' councils running production under a labour-voucher exchange during the socialist phase of the communist mode of production.

## Organicism, grouped values, and the Doctrine overview (v2.1)
- New values: Organicism (philosophical) and Organic nationalism (nation), each with an icon. New ideology: Organic Nationalism, which holds both and Organic state.
- Custom results groups each category's values under sub-headings (for example Classical, Existential, Worldview), so values sit clearly together.
- The Doctrine builder opens on an Overview: add the values that define a movement, with a short note on how each works in it, and export a clean overview image. Lanes remain available behind the Lanes switch.

## Council planning icon fix (v2.1)
- The Council planning icon is cropped to its circle with a transparent surround, so it no longer shows as an offset square.

## Community ideologies (v2.1)
- Added three community-submitted ideologies from shared results: PewDiePie Futurism, Erinism and Esoteric National-Socialism. Each is marked in its description as a community entry that describes no real movement; the last is included without endorsement.

## New nationalisms on ideologies (v2.1)
- The new nationalism types are attached by group: Third Position ideologies hold Ultra Nationalism and Economic Nationalism; Conservative ideologies hold Patriotic, Heritage and State Nationalism; Liberal ideologies hold Liberal Nationalism; Centrist ideologies hold Economic Nationalism; Centre-Left ideologies hold Regional and Green Nationalism; Reactionary ideologies hold Heritage Nationalism. 211 ideologies are affected.

## Values from Franco Freda's proposals (v2.1)
- Added eleven values, each described as Franco Freda's proposal: state ownership of material wealth, enterprise management committees, single state bank, hierocracy, appointed council government, education for productive work, youth labour houses, popular militia, differentiated freedom, metaphysical statism, and accelerated collapse of the existing order.
- Added the ideology Freda's Popular State (Third Position) to hold them. Its description states that it describes the author's proposal, not an existing state.

## Council planning group (v2.1)
- Council planning is grouped under Socialists in the economic values, not Welfare.

## Class nationalism (v2.1)
- Added the nation value Class nationalism, with its own icon and a quiz answer. It is attached to Social Nationalism and Revolutionary Nationalism.

## PewDiePie Futurism values (v2.1)
- PewDiePie Futurism's values now match the latest result: proprietary corporatism, collective distribution, futurism, organic state, romantic nationalism, autarky, prometheanism, regimentalism, centralism, actual idealism, ethical statism, honor ethics and spontaneous insurrection. The name is unchanged.

## Jungism and value names (v2.1)
- Added the ideology Jungism, based on the early National Socialist theory of Rudolf Jung (1882–1945), and described with his antisemitism stated.
- Value names are cleaned up for consistency: title case throughout, no hyphen after Social (Social Corporatism, Social Distributism, Social Progressivism, Mutual Distributism), and shorter names for long values. The matching quiz answers use the new names.
- Platonism is now shown as Platonism and Neo-Platonism.
- Note: the value ID representative_democracy is not in any category and is kept for now; it can be removed if you agree.
- Jungism is based on Rudolf Jung, not Carl Jung. It holds corporatism, state enterprise revenue, folk traditionalism, partocracy and ethnic nationalism. The description states that Jung was antisemitic and that the entry is included for historical classification, not endorsed.

## Swap slavery system for integral humanism, national distributism and social credit (v2.1)
- The slavery system value is removed everywhere, including the icon and the quiz answer. It had been added to every capitalist ideology.
- Added Integral Humanism (philosophical), National Distributism and Social Credit (economic), each with an icon, a description and a quiz answer. Integral Humanism is held by Integralism and Brazilian Integralism; National Distributism by the distributist ideologies; Social Credit by the Social Credit ideology.
- Removed the ideology Revolutionary Nationalism, and its associated values.

## Integral Humanism attachments (v2.1)
- Integral Humanism (Jacques Maritain, 1936) is no longer attached to Integralism or Brazilian Integralism, which are different movements. It is now held by Christian Democracy and Catholic Social Teaching.
- Its description now states what the 1936 book argued.

## Cyber-Council Planning group (v2.1)
- Cyber-Council Planning is grouped under Socialists in the economic values, not Welfare, to match Council Planning.

## Monarquia Syndicalista group and personalism (v2.1)
- Monarquia Syndicalista (the Portuguese National Syndicalist movement) is moved from Reactionary to Third Position.
- Its philosophical value is now Personalism in place of Stoicism.

## Values held by at least two ideologies (v2.1)
- Every value that was held by fewer than two ideologies is now attached to at least two, except values made for one specific ideology: the Freda values, and the values named after their ideology (Austrian Economics, Social Credit, Mohism, Obscurantism, Dilettantism, Organic Nationalism). Those stay with their single ideology and their descriptions are unchanged.

## Developmentalism description and icon (v2.1)
- Developmentalism uses a shorter summary: industrial modernisation as the basis of national prosperity, with domestic manufacturing, infrastructure and state-supported technology pursued in a way that is compatible with ecological sustainability.
- Its icon matches the Industrialism icon, in a teal disc with an amber outline. The value is kept as one entry rather than duplicated.

## Quiz answers no longer show ideology names (v2.1)
- The Austrian economics and Social Credit answers showed the ideology names. They now describe the position, in all five languages.

## Developmentalism renamed (v2.1)
- The value Developmentalism is now shown as Neo-Industrialism in English, including its quiz answer. Its ID is unchanged.

## Neo-Industrialism moved to Technology (v2.1)
- Neo-Industrialism (formerly Developmentalism) is moved from the economic values to the technology values, with its icon and quiz answer. Its eight holders keep it under Technology. Its ID is unchanged.

## Neo-Industrialism icon ring (v2.1)
- The ring on the Neo-Industrialism icon is black, to match the outline and the logo in the middle.

## Developmental Autonomy (v2.1)
- Added the social control value Developmental Autonomy, with the description supplied: social control that maximises people's capacity for authentic self-direction while limiting interference in the ends they choose. It is held by Classical Liberalism, Social Liberalism and Libertarian Socialism, and has its own icon and quiz answer.

## Neo-Developmentalism (v2.1)
- Added the ideology Neo-Developmentalism (Accelerationist), with the values from a result named through the name your ideology feature. Its description identifies it as the ideology of the site's creator, @accelibate.

## Religion (custom mode) (v2.1)
- New custom-only value set: Religion. It appears in custom results and exports, but not in the quiz or the matching.
- 32 values in four groups: beliefs (theism, atheism, agnosticism, deism); traditions (Christianity, Islam, Judaism, Buddhism, Hinduism); Christian churches and denominations (Catholicism, Protestantism, Eastern Orthodoxy, Byzantine Catholicism, Calvinism, Lutheranism, Anglicanism, Methodism); Islamic, Buddhist and Hindu traditions; and theology (systematic, reformed, Augustinian, Thomistic, scholastic, liberation and natural theology).
- Icons: Protestantism uses the plain Latin cross; Eastern Orthodoxy uses the Greek cross with extra bars.
- Each value is attached to two ideologies.

## Beliefs moved to Philosophical Values (v2.1)
- Theism, atheism, agnosticism and deism moved from Religion into Philosophical Values, so they appear in the quiz. Their icons and ideology links moved with them, and their quiz answers describe the position.
- Christianity and the other traditions remain in Religion, custom mode only.

## Merged overlapping values (v2.1)
- Merged four values that describe the same system: Absolute Monarchy into Autocracy; Heritage Nationalism into Cultural Nationalism; Liberal Nationalism into Civic Nationalism; Rhine Capitalism into Social Market. Their ideologies now hold the value they merged into, and their quiz answers and icons were removed.
- Reviewed and kept separate: Accelerated Collapse and Acceleration Strategy, Corporatism and Neocorporatism, Calvinism and Reformed Theology, Permissivism and Civil Libertarianism, Regimentalism and Disciplinarianism, and Isolationism and Non-Interventionism.

## Batch: ethnic nationalisms, taxation, Carlylism, praxis forms, three ideologies (v2.1)
- Added ethnic nationalisms: Black Nationalism, White Nationalism, White Separatism, Pan-Arabism, Pan-Africanism; and Ethnic Distributism and Ethnocracy.
- Added Carlylism (philosophical), described from Thomas Carlyle's outlook.
- Added taxation values: Ability-to-Pay Taxation, Benefit Principle, Neutral Taxation, Optimal Taxation, Single Tax, Seigniorage, Resource Dividend, Negative Income Taxation, Sovereign Wealth Financing, User-Fee Financing, and Selective Taxation.
- Added praxis forms of political violence, described neutrally as methods: Bombing Campaign, Indiscriminate Bombing, Rampage Attacks, and Targeted Killings.
- Added ideologies: Metaxism, Pol-Potism, and Symbionese Liberation Army.
- Minarchism uses the supplied yellow snake, cropped to a circle.
- Quiz answers for new values describe the position rather than naming it.

## Selective Taxation icon (v2.1)
- The Selective Taxation icon is a carrot.

## Revolutionary Nationalism split (v2.1)
- Revolutionary Nationalism is split into five sects, each a separate ideology: Sovereign Labour Nationalism, Anti-Imperial Revolutionary Nationalism, Agrarian Revolutionary Nationalism, Technocratic Revolutionary Nationalism, and Cultural Revolutionary Nationalism. Each is marked in its description as a constructed variant for classification, not a historical movement.

## Accelerated Collapse merged (v2.1)
- Accelerated Collapse (Franco Freda) is merged into Acceleration Strategy. Freda's Popular State now holds Acceleration Strategy. The quiz answer and icon for Accelerated Collapse are removed.

## Twelve values and four ideologies (v2.1)
- Values added: Participatory Budgeting, Sortition, Deliberative Democracy, Consociationalism, Sociocracy, Cooperative Ownership, Universal Basic Services, Carbon Dividend, Solidarism, Eudaimonia, Pluralism, and Secularism. Each has an icon, a description, and a quiz answer written as a position.
- Ideologies added: Deliberative Republicanism, Consociational Federalism, Solidarist Republic, and Secular Pluralism. Each is marked as a constructed variant for classification.

## Doctrine builder removed (v2.1)
- The Doctrine builder page and its menu card are removed. Custom results remains the place for building a result.
