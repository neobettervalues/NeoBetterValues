/* Themes: a list of palettes. The toggle button cycles through them; each palette sets the same colour
   variables the site already uses. "scheme" decides the sun/moon icon and the light-only rules in style.css. */
const THEMES = [
    { id: 'classic-dark', name: 'Classic dark', scheme: 'dark', vars: null },
    { id: 'classic-light', name: 'Classic light', scheme: 'light', vars: null },
    { id: 'ocean', name: 'Ocean', scheme: 'dark', vars: { bg: '#0b1f2e', card: '#13324a', text: '#e6f4fb', dim: '#8fb8cc', accent: '#4fc3f7', soft: '#2a6f8f' } },
    { id: 'forest', name: 'Forest', scheme: 'dark', vars: { bg: '#101f14', card: '#183424', text: '#eef7ee', dim: '#9cc5a4', accent: '#7bd389', soft: '#3d7a4d' } },
    { id: 'sunset', name: 'Sunset', scheme: 'dark', vars: { bg: '#241018', card: '#3a1a24', text: '#fff1e8', dim: '#d6a4a4', accent: '#ff8a5b', soft: '#9b4a3a' } },
    { id: 'midnight', name: 'Midnight', scheme: 'dark', vars: { bg: '#0a0a1f', card: '#17173a', text: '#e8e8ff', dim: '#9a9ad6', accent: '#9d8cff', soft: '#4b3f9a' } },
    { id: 'coffee', name: 'Coffee', scheme: 'dark', vars: { bg: '#1e1610', card: '#33261b', text: '#f5ead9', dim: '#bfa68a', accent: '#d9a066', soft: '#7a5a3a' } },
    { id: 'slate', name: 'Slate', scheme: 'dark', vars: { bg: '#1b2330', card: '#26313f', text: '#e5eaf1', dim: '#97a5b7', accent: '#8ab4f8', soft: '#4a5d75' } },
    { id: 'cherry', name: 'Cherry', scheme: 'dark', vars: { bg: '#1f0d12', card: '#331820', text: '#ffe9ee', dim: '#d9a0ae', accent: '#e63946', soft: '#7a2530' } },
    { id: 'sand', name: 'Sand', scheme: 'light', vars: { bg: '#f5ecd9', card: '#fffaf0', text: '#3b2f20', dim: '#7d6a52', accent: '#b5651d', soft: '#d9b98a' } },
    { id: 'mint', name: 'Mint', scheme: 'light', vars: { bg: '#e9f8f1', card: '#ffffff', text: '#1d3d2e', dim: '#55796a', accent: '#2a9d6f', soft: '#9fd9bf' } },
    { id: 'lavender', name: 'Lavender', scheme: 'light', vars: { bg: '#f1ecfb', card: '#ffffff', text: '#2e2450', dim: '#6f6293', accent: '#7b5ccf', soft: '#c3b5ec' } },
    { id: 'paper', name: 'Paper', scheme: 'light', vars: { bg: '#fbfbf8', card: '#ffffff', text: '#222222', dim: '#666666', accent: '#333333', soft: '#cccccc' } },
    { id: 'harvest', name: 'Harvest', scheme: 'light', vars: { bg: '#fdf3e1', card: '#fffdf7', text: '#4a2c0a', dim: '#8a6436', accent: '#c4601c', soft: '#f0c48a' } }
];
const THEME_VARS = { bg: '--bg-color', card: '--card-bg', text: '--text-primary', dim: '--text-dim', accent: '--accent-primary', soft: '--accent-soft' };

function themeById(id) { return THEMES.find(t => t.id === id) || THEMES[0]; }

function applyTheme(id) {
    const theme = themeById(id);
    const root = document.documentElement;
    root.setAttribute('data-theme', theme.scheme);
    root.setAttribute('data-palette', theme.id);
    Object.values(THEME_VARS).forEach(v => root.style.removeProperty(v));
    if (theme.vars) {
        Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(THEME_VARS[k], v));
        root.style.setProperty('--border-color', theme.scheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)');
        root.style.setProperty('--card-border', theme.scheme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)');
    } else {
        root.style.removeProperty('--border-color');
        root.style.removeProperty('--card-border');
    }
    localStorage.setItem('nv_palette', theme.id);
    localStorage.setItem('nv_theme', theme.scheme);
}

// version 1.5 look: switched on from 26 December
(function () {
    const now = new Date();
    if (now >= new Date(now.getFullYear(), 11, 26)) document.documentElement.classList.add('v15');
})();

(function () {
    const saved = localStorage.getItem('nv_palette') || (localStorage.getItem('nv_theme') === 'light' ? 'classic-light' : 'classic-dark');
    applyTheme(saved);
})();

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-palette') || 'classic-dark';
    const index = THEMES.findIndex(t => t.id === current);
    applyTheme(THEMES[(index + 1) % THEMES.length].id);
}

window.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.theme-toggle-corner')) {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'theme-toggle-corner';
        toggleBtn.setAttribute('onclick', 'toggleTheme()');
        toggleBtn.setAttribute('aria-label', 'Change theme');
        toggleBtn.innerHTML = `
            <svg width="80" height="80" viewBox="0 0 250 250" aria-hidden="true">
                <path d="M0,0 L250,250 L250,0 Z"></path>
                <!-- Sun Icon (visible in dark mode) -->
                <g class="icon-sun" transform="translate(142, 52) scale(2.2)">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                </g>
                <!-- Moon Icon (visible in light mode) -->
                <g class="icon-moon" transform="translate(142, 52) scale(2.2)">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </g>
            </svg>
        `;
        document.body.prepend(toggleBtn);
    }
});
