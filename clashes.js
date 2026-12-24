/* Clash measure and ranking for the results page. Used by the clash list and the pulse. */
function answersOf(results) {
    const out = {};
    Object.entries(results || {}).forEach(([c, v]) => {
        const list = Array.isArray(v) ? v : (v ? [v] : []);
        if (list.length) out[c] = list;
    });
    return out;
}

// A clash is a conflict between positions the project already treats as incompatible (incompatibleSubCategories).
// Different but compatible positions are not counted. Per dimension both sides define: 1 if their values conflict, else 0.
// The clash percentage is the share of compared dimensions that conflict.
function groupOf(cat, value) {
    const groups = (subCategories || {})[cat] || {};
    return Object.keys(groups).find(g => groups[g].includes(value)) || null;
}
function incompatible(g1, g2) {
    const a = (incompatibleSubCategories || {})[g1] || [];
    const b = (incompatibleSubCategories || {})[g2] || [];
    return a.includes(g2) || b.includes(g1);
}
function clashOf(answers, name) {
    const req = ideologies[name] || {};
    let conflicts = 0, compared = 0;
    categories.forEach(c => {
        const mine = answers[c];
        const theirs = req[c] == null ? [] : (Array.isArray(req[c]) ? req[c] : [req[c]]);
        if (!mine || !theirs.length) return;
        compared++;
        if (mine.some(v => theirs.includes(v))) return;
        const conflict = mine.some(v => theirs.some(x => {
            const g1 = groupOf(c, v), g2 = groupOf(c, x);
            return g1 && g2 && g1 !== g2 && incompatible(g1, g2);
        }));
        if (conflict) conflicts++;
    });
    return compared ? { p: conflicts / compared, compared } : null;
}

function clashResult(results) {
    const answers = answersOf(results);
    const p = {}, compared = {};
    Object.keys(ideologies).forEach(n => {
        const c = clashOf(answers, n);
        p[n] = c ? c.p : null; compared[n] = c ? c.compared : 0;
    });
    // only ideologies compared on at least 4 dimensions are placed or ranked (too little evidence otherwise)
    const placed = Object.keys(p).filter(n => p[n] != null && compared[n] >= 4);
    const clashes = placed.slice()
        .sort((a, b) => p[b] - p[a] || compared[b] - compared[a] || a.localeCompare(b))
        .slice(0, 3).map(n => ({ name: n, percent: Math.round(p[n] * 100), compared: compared[n] }));
    return { p, placed, clashes };
}


function renderClashes(results) {
    const box = document.getElementById('ideology-map');
    if (!box) return;
    box.innerHTML = '';
    if (Object.keys(answersOf(results)).length < 2) { box.style.display = 'none'; return; }
    const r = clashResult(results);
    if (!r.clashes.length) { box.style.display = 'none'; return; }
    box.style.display = 'block';
    const list = document.createElement('div'); list.className = 'clash-list';
    const h = document.createElement('h3'); h.innerText = I18n.t('biggestClashes') || 'Biggest clashes'; list.appendChild(h);
    r.clashes.forEach(c => {
        const row = document.createElement('div'); row.className = 'clash-row';
        const top = document.createElement('div'); top.className = 'clash-top';
        const nm = document.createElement('span'); nm.className = 'clash-name'; nm.innerText = I18n.getIdeologyName(c.name);
        const pc = document.createElement('strong'); pc.className = 'clash-percent'; pc.innerText = c.percent + '%';
        top.appendChild(nm); top.appendChild(pc);
        const track = document.createElement('div'); track.className = 'clash-track';
        const fill = document.createElement('div'); fill.className = 'clash-fill';
        fill.style.width = Math.max(4, c.percent) + '%';
        track.appendChild(fill);
        row.appendChild(top); row.appendChild(track); list.appendChild(row);
    });
    box.appendChild(list);
}
