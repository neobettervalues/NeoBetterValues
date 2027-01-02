/* NeoBetterValues v2.2: shared helpers for exporting results as an image and sharing results by link. */
const NBV = (function () {
    const VERSION = 'v2.2';

    function cssVar(name, fallback) {
        const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return v || fallback;
    }

    function t(key, fallback) {
        try { const s = I18n.t(key); return (s && s !== key) ? s : fallback; } catch (e) { return fallback; }
    }

    /* ---------- results in the URL (share links) ---------- */
    function encodeResults(results) {
        return btoa(unescape(encodeURIComponent(JSON.stringify(results))));
    }

    function decodeResults(text) {
        try { return JSON.parse(decodeURIComponent(escape(atob(text)))); } catch (e) { return null; }
    }

    function sharedResults() {
        const m = /[#&]r=([^&]+)/.exec(location.hash || '');
        return m ? decodeResults(decodeURIComponent(m[1])) : null;
    }

    function isShared() { return !!sharedResults(); }

    function activeResults() {
        return sharedResults() || JSON.parse(localStorage.getItem('quizResults') || '{}');
    }

    function shareUrl(results) {
        const base = location.href.split('#')[0].split('?')[0].replace(/[^/]*$/, 'results.html');
        return base + '#r=' + encodeURIComponent(encodeResults(results));
    }

    async function copyShareLink(results, button) {
        const url = shareUrl(results);
        let ok = false;
        try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { /* fall through */ }
        if (!ok) { window.prompt(t('copyShareLink', 'Copy share link'), url); return; }
        if (button) {
            const original = button.innerText;
            button.innerText = t('linkCopied', 'Link copied!');
            setTimeout(() => { button.innerText = original; }, 1800);
        }
    }

    /* ---------- export results as a PNG ---------- */
    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function wrapText(ctx, text, maxWidth, maxLines) {
        const words = String(text).split(/\s+/);
        const lines = [];
        let line = '';
        for (const word of words) {
            const test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width <= maxWidth || !line) { line = test; }
            else { lines.push(line); line = word; }
        }
        if (line) lines.push(line);
        if (lines.length > maxLines) {
            lines.length = maxLines;
            lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '\u2026';
        }
        return lines;
    }

    function loadImage(src) {
        return new Promise(resolve => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
        });
    }

    function readLabel(id) {
        const el = document.getElementById(id);
        if (!el || el.style.display === 'none') return null;
        const text = (el.innerText || '').split('\n')[0].trim();
        if (!text) return null;
        const cs = getComputedStyle(el);
        const bg = cs.backgroundColor;
        const hasBg = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
        return { text, color: hasBg ? bg : cs.borderColor || cs.color, filled: hasBg };
    }

    // Screenshot of what is on the page: the result label, then the chosen values, as they look on screen.
    // number of columns for the values in the screenshot export (change here to re-lay the grid)
    const SCREENSHOT_COLUMNS = 4;

    async function exportScreenshot(results) {
        // The real elements (not copies) are moved into a portrait capture box, so ids and styles stay intact.
        // They are moved back afterwards, and the grid's temporary layout is undone.
        const ids = ['label', 'secondary-label', 'results-container'];
        const moved = [];
        const text = cssVar('--text-primary', '#fafafa');
        const box = document.createElement('div');
        box.style.cssText = 'position:absolute;left:0;top:0;width:720px;padding:48px 40px;box-sizing:border-box;text-align:center;display:flex;flex-direction:column;align-items:center;gap:22px;background:' + cssVar('--bg-color', '#18181b') + ';';
        const title = document.createElement('div');
        title.textContent = 'NeoBetterValues';
        title.style.cssText = 'font-size:34px;font-weight:800;letter-spacing:-0.5px;color:' + text + ';';
        box.appendChild(title);
        let grid = null, gridStyle = '';
        // custom mode shows its chip sections on the page; the export shows only the chosen values, as a grid
        const container = document.getElementById('results-container');
        let replacement = null;
        if (container && container.classList.contains('custom-sections')) {
            const dim = cssVar('--text-dim', '#a1a1aa');
            replacement = document.createElement('div');
            replacement.style.cssText = 'display:grid;grid-template-columns:repeat(' + SCREENSHOT_COLUMNS + ', minmax(0, 1fr));gap:20px 16px;width:100%;';
            [...categories, ...(typeof customCategories !== 'undefined' ? customCategories : [])].forEach(c => {
                const v = results && results[c];
                (Array.isArray(v) ? v : (v ? [v] : [])).forEach(id => {
                    const item = document.createElement('div');
                    item.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;';
                    item.appendChild(createValueIcon(c, id, 'result-icon', I18n.getValueName(c, id)));
                    const name = document.createElement('p');
                    name.style.cssText = 'margin:0;font-weight:800;font-size:0.9rem;text-align:center;color:' + text + ';';
                    name.innerText = I18n.getValueName(c, id);
                    const cat = document.createElement('p');
                    cat.style.cssText = 'margin:0;font-size:0.72rem;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:' + dim + ';';
                    cat.innerText = I18n.getCategoryTitle(c);
                    item.appendChild(name); item.appendChild(cat);
                    replacement.appendChild(item);
                });
            });
        }
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (!el || getComputedStyle(el).display === 'none') return;
            if (id === 'results-container' && replacement) { box.appendChild(replacement); return; }
            moved.push({ el, parent: el.parentNode, next: el.nextSibling });
            if (id === 'results-container') { grid = el; gridStyle = el.getAttribute('style') || ''; el.style.gridTemplateColumns = 'repeat(' + SCREENSHOT_COLUMNS + ', minmax(0, 1fr))'; el.style.width = '100%'; }
            box.appendChild(el);
        });
        document.body.appendChild(box);
        try {
            const url = await htmlToImage.toPng(box, { pixelRatio: 2, cacheBust: true, backgroundColor: cssVar('--bg-color', '#18181b') });
            const a = document.createElement('a');
            a.href = url; a.download = 'neobettervalues-result.png';
            document.body.appendChild(a); a.click(); a.remove();
        } finally {
            if (grid) grid.setAttribute('style', gridStyle);
            moved.reverse().forEach(m => m.parent.insertBefore(m.el, m.next));
            box.remove();
        }
    }

    // every export uses the same drawn image (the custom mode style). The screenshot code is kept but not used.
    async function exportImage(results) {
        return exportCanvas(results);
    }

    async function exportCanvas(results) {
        const FONT = '"Nunito", "Quicksand", system-ui, -apple-system, "Segoe UI", sans-serif';
        const bgColor = cssVar('--bg-color', '#18181b');
        const cardBg = cssVar('--card-bg', '#27272a');
        const textPrimary = cssVar('--text-primary', '#fafafa');
        const textDim = cssVar('--text-dim', '#a1a1aa');

        const entries = [];
        [...categories, ...(typeof customCategories !== 'undefined' ? customCategories : [])].forEach(c => {
            const v = results && results[c];
            (Array.isArray(v) ? v : (v ? [v] : [])).forEach(id => entries.push({ category: c, id }));
        });
        let primary = readLabel('label');
        const secondary = readLabel('secondary-label');
        // a name typed on the custom page becomes the title of the result
        const typedName = (document.getElementById('custom-name') || {}).value;
        if (typedName && typedName.trim()) primary = { text: typedName.trim(), color: primary ? primary.color : '#5b5b5b', filled: true };

        const W = 1200, PAD = 48, GAP = 24, COLS = 4;
        const headerH = 84, footerH = 72;
        const cardW = Math.floor((W - PAD * 2 - GAP * (COLS - 1)) / COLS);
        const cellH = 214;
        const rows = Math.ceil(entries.length / COLS);
        const primaryH = primary ? 124 : 0;
        const secondaryH = secondary ? 64 : 0;
        const topH = (primary ? primaryH + 22 : 0) + (secondary ? secondaryH + 30 : 0);
        const pulseH = 0;
        const H = PAD + headerH + topH + rows * cellH + Math.max(0, rows - 1) * GAP + pulseH + footerH;

        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = Math.max(H, 200);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = bgColor; ctx.fillRect(0, 0, W, canvas.height);
        ctx.textBaseline = 'alphabetic';
        // header: the site name and version
        ctx.fillStyle = textPrimary; ctx.textAlign = 'left'; ctx.font = `800 40px ${FONT}`;
        ctx.fillText('NeoBetterValues', PAD, PAD + 40);
        const nameW = ctx.measureText('NeoBetterValues').width;
        ctx.font = `800 18px ${FONT}`;
        const badgeW = ctx.measureText(VERSION).width + 26;
        roundRect(ctx, PAD + nameW + 14, PAD + 12, badgeW, 32, 16);
        ctx.fillStyle = cssVar('--card-bg', '#27272a'); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = cssVar('--card-border', '#3f3f46'); ctx.stroke();
        ctx.fillStyle = textDim; ctx.textAlign = 'center'; ctx.fillText(VERSION, PAD + nameW + 14 + badgeW / 2, PAD + 34);
        let y = PAD + headerH;

        // results on top, as on the results page
        if (primary) {
            roundRect(ctx, PAD, y, W - PAD * 2, primaryH, primaryH / 2);
            ctx.fillStyle = primary.filled ? primary.color : cardBg; ctx.fill();
            ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
            let size = 56; ctx.font = `800 ${size}px ${FONT}`;
            while (ctx.measureText(primary.text).width > W - PAD * 2 - 90 && size > 26) { size -= 2; ctx.font = `800 ${size}px ${FONT}`; }
            ctx.fillText(primary.text, W / 2, y + primaryH / 2 + size * 0.36);
            y += primaryH + 22;
        }
        if (secondary) {
            roundRect(ctx, PAD + 60, y, W - PAD * 2 - 120, secondaryH, secondaryH / 2);
            ctx.lineWidth = 3; ctx.strokeStyle = secondary.color; ctx.stroke();
            ctx.fillStyle = textPrimary; ctx.textAlign = 'center';
            let size = 26; ctx.font = `700 ${size}px ${FONT}`;
            while (ctx.measureText(secondary.text).width > W - PAD * 2 - 160 && size > 14) { size -= 1; ctx.font = `700 ${size}px ${FONT}`; }
            ctx.fillText(secondary.text, W / 2, y + secondaryH / 2 + size * 0.36);
            y += secondaryH + 30;
        }

        // chosen values: icon, name and category, drawn like the site's own result items
        const images = await Promise.all(entries.map(e => loadImage(getValueIconPath(e.category, e.id))));
        entries.forEach((e, i) => {
            const row = Math.floor(i / COLS), rowStart = row * COLS;
            const rowCount = Math.min(COLS, entries.length - rowStart);
            const rowW = rowCount * cardW + (rowCount - 1) * GAP;
            const offset = (W - PAD * 2 - rowW) / 2;          // centres an unfinished last row
            const x = PAD + offset + (i - rowStart) * (cardW + GAP);
            const cy = y + row * (cellH + GAP);
            const size = 120;
            const ix = x + (cardW - size) / 2;
            const img = images[i];
            if (img) { try { ctx.drawImage(img, ix, cy, size, size); } catch (err) {} }
            ctx.textAlign = 'center';
            ctx.fillStyle = textPrimary;
            ctx.font = `800 22px ${FONT}`;
            const lines = wrapText(ctx, I18n.getValueName(e.category, e.id), cardW - 8, 2);
            lines.forEach((ln, li) => ctx.fillText(ln, x + cardW / 2, cy + size + 34 + li * 26));
            ctx.fillStyle = textDim;
            ctx.font = `700 14px ${FONT}`;
            const catY = cy + size + 34 + (lines.length - 1) * 26 + 34;
            ctx.fillText(String(I18n.getCategoryTitle(e.category)).toUpperCase(), x + cardW / 2, catY);
        });

        // footer: link to the main menu
        const menuUrl = location.protocol.startsWith('http') ? location.origin + location.pathname.replace(/[^/]*$/, 'index.html') : 'index.html';
        ctx.textAlign = 'center'; ctx.fillStyle = textDim; ctx.font = `700 18px ${FONT}`;
        ctx.fillText(menuUrl, W / 2, canvas.height - PAD / 2 - 6);
        try {
            const blob = await new Promise((resolve, reject) => {
                try { canvas.toBlob(b => b ? resolve(b) : reject(new Error('empty')), 'image/png'); } catch (err) { reject(err); }
            });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'neobettervalues-result.png';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        } catch (err) {
            alert(t('exportFailed', 'Could not create the image. Open the site over http(s) and try again.'));
        }
    }

    return { VERSION, activeResults, isShared, shareUrl, copyShareLink, exportImage, encodeResults, decodeResults };
})();
