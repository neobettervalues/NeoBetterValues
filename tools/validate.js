// Data integrity check for NeoBetterValues. Run from the project root: node tools/validate.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(read('translations.js') + ';' + read('data.js') +
    ';this.__d={TRANSLATIONS,categories,categoryValues,ideologies,iconSources,valueIconExtensions,ideologyGroups}', ctx);
const { TRANSLATIONS, categories, categoryValues, ideologies, iconSources, valueIconExtensions, ideologyGroups } = ctx.__d;
const tree = JSON.parse(read('questions_tree.json'));
const asArr = v => Array.isArray(v) ? v : [v];
const problems = [];
const fail = m => problems.push(m);

for (const [name, req] of Object.entries(ideologies)) {
    if (!Object.values(ideologyGroups).some(l => l.includes(name))) fail(`ideology not in any group: ${name}`);
    for (const [c, v] of Object.entries(req)) {
        if (c === 'group' || c === 'color') continue;
        for (const x of asArr(v)) if (!(categoryValues[c] || []).includes(x)) fail(`${name}: unknown ${c} value "${x}"`);
    }
    if (!TRANSLATIONS.en.descriptions[name]) fail(`no English description: ${name}`);
}
for (const cat of categories) {
    const nodes = tree[cat] || [];
    const ids = new Set(nodes.filter(n => n.options).map(n => n.id));
    const ends = new Set();
    nodes.forEach(n => (n.options || []).forEach(o => { if (!ids.has(o.next)) ends.add(o.next); }));
    for (const v of categoryValues[cat]) if (!ends.has(v)) fail(`${cat}: "${v}" is not reachable in the quiz`);
    for (const e of ends) if (!categoryValues[cat].includes(e)) fail(`${cat}: quiz endpoint "${e}" is not a value`);
    for (const v of categoryValues[cat]) {
        const ext = valueIconExtensions[v] || 'svg';
        if (!fs.existsSync(path.join(root, 'icons', cat, `${v}.${ext}`))) fail(`missing icon: icons/${cat}/${v}.${ext}`);
        if (!TRANSLATIONS.en.values[v]) fail(`no English name: ${v}`);
        if (!TRANSLATIONS.en.descriptions[v]) fail(`no English description: ${v}`);
    }
}
for (const [id, src] of Object.entries(iconSources)) if (String(src).toLowerCase() === 'ai') fail(`icon labeled "ai": ${id}`);

const total = Object.values(categoryValues).reduce((n, v) => n + v.length, 0);
console.log(`${categories.length} dimensions, ${total} values, ${Object.keys(ideologies).length} ideologies`);
if (problems.length) { console.log(`\n${problems.length} problem(s):`); problems.forEach(p => console.log(' - ' + p)); process.exit(1); }
console.log('OK: no problems found');
