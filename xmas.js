// Falling snow for the Christmas theme. Skipped for users who prefer reduced motion.
(function () {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const flakes = ['\u2744', '\u2745', '\u2746', '\u2022'];
    for (let i = 0; i < 40; i++) {
        const s = document.createElement('span');
        s.className = 'xmas-snow';
        s.textContent = flakes[i % flakes.length];
        s.style.left = (Math.random() * 100) + 'vw';
        s.style.fontSize = (10 + Math.random() * 14) + 'px';
        s.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);
        s.style.animationDuration = (9 + Math.random() * 12) + 's';
        s.style.animationDelay = (-Math.random() * 20) + 's';
        document.body.appendChild(s);
    }
})();
