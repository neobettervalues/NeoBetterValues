/* Private compass. Runs only on compass.html. Nothing is saved or sent anywhere. */
function compassPosition(results) {
    const answers = answersOf(results);
    const xs = [], ys = [];
    categories.forEach(c => {
        const list = answers[c] || [];
        list.forEach(v => {
            if (c === 'economics' || c === 'resource_management') { if (v in COMPASS_X) xs.push(COMPASS_X[v]); }
            if (c === 'authority' || c === 'social_control') { if (v in COMPASS_Y) ys.push(COMPASS_Y[v]); }
        });
    });
    const avg = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0;
    return { x: avg(xs), y: avg(ys), xCount: xs.length, yCount: ys.length };
}

function matchFigureAndBooks(results, ranked) {
    const answers = answersOf(results);
    const chosen = new Set(Object.values(answers).flat());
    const tagsFor = name => [name];
    let figure = null, book = [];
    for (const name of ranked) {
        figure = COMPASS_FIGURES.find(f => f.tag === name);
        if (figure) break;
    }
    if (!figure) figure = COMPASS_FIGURES.find(f => chosen.has(f.tag)) || null;
    const booksFor = tags => COMPASS_BOOKS.filter(b => tags.includes(b.tag));
    for (const name of ranked) { book = book.concat(booksFor([name]).filter(b => !book.includes(b))); if (book.length >= 2) break; }
    if (figure && book.length < 2) book = book.concat(booksFor([figure.tag]).filter(b => !book.includes(b)));
    if (!book.length) book = booksFor([...chosen]).slice(0, 2);
    return { figure, books: book.slice(0, 2) };
}

function renderCompass() {
    const results = NBV.activeResults() || {};
    const pos = compassPosition(results);
    const note = document.getElementById('compass-note');
    const svgBox = document.getElementById('compass-plot');
    const details = document.getElementById('compass-details');
    if (Object.keys(answersOf(results)).length < 2 || (pos.xCount === 0 && pos.yCount === 0)) {
        note.innerText = 'Answer the quiz first, then come back here.';
        svgBox.innerHTML = ''; details.innerHTML = ''; return;
    }
    note.innerText = 'Private to this device. Not included in exports.';
    const S = 360, C = S / 2, R = 150;
    const px = C + pos.x * R, py = C - pos.y * R;
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${S} ${S}`); svg.setAttribute('class', 'compass-svg');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Your position');
    const line = (x1, y1, x2, y2) => { const l = document.createElementNS(NS, 'line'); l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); l.setAttribute('class', 'compass-axis'); svg.appendChild(l); };
    line(C - R, C, C + R, C); line(C, C - R, C, C + R);
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', px); dot.setAttribute('cy', py); dot.setAttribute('r', 9); dot.setAttribute('class', 'compass-dot');
    svg.appendChild(dot);
    svgBox.innerHTML = ''; svgBox.appendChild(svg);

    const clash = clashResult(results);
    const ranked = clash.placed.slice().sort((a, b) => clash.p[a] - clash.p[b] || a.localeCompare(b));
    const { figure, books } = matchFigureAndBooks(results, ranked);
    details.innerHTML = '';
    const block = (title, html) => { const d = document.createElement('div'); d.className = 'description-box compass-block'; const h = document.createElement('h3'); h.innerText = title; d.appendChild(h); const p = document.createElement('div'); p.innerHTML = html; d.appendChild(p); details.appendChild(d); };
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    if (ranked[0]) block('Closest ideology', `<strong>${esc(I18n.getIdeologyName(ranked[0]))}</strong>`);
    block('Biggest clashes', clash.clashes.map(c => `<div class="clash-row"><span>${esc(I18n.getIdeologyName(c.name))}</span><strong>${c.percent}%</strong></div>`).join('') || 'Not enough answers to rank clashes.');
    block('Closest public figure', figure ? `<strong>${esc(figure.name)}</strong> (${esc(figure.years)}). ${esc(figure.note)}` : 'No figure matched your results.');
    block('Books to read', books.length ? books.map(b => `<p><strong>${esc(b.title)}</strong>, ${esc(b.author)} (${b.year})</p>`).join('') : 'No book matched your results.');
}

document.addEventListener('DOMContentLoaded', renderCompass);
