const themeToggle = document.getElementById('theme-toggle');
const label       = document.getElementById('label');
const thumbIcon   = document.getElementById('thumb-icon');
const starsContainer = document.getElementById('stars');

/* ── Generate stars ── */
function generateStars(count) {
    starsContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        const size = Math.random() * 3 + 1;
        star.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            top: ${Math.random() * 75}%;
            left: ${Math.random() * 100}%;
            --dur: ${(Math.random() * 3 + 2).toFixed(2)}s;
            --delay: -${(Math.random() * 5).toFixed(2)}s;
        `;
        starsContainer.appendChild(star);
    }
}

generateStars(140);

/* ── Apply theme ── */
function applyTheme(isNight) {
    if (isNight) {
        document.documentElement.setAttribute('data-theme', 'night');
        label.textContent = '🌙 Noite';
        thumbIcon.textContent = '🌙';
        localStorage.setItem('theme', 'night');
    } else {
        document.documentElement.setAttribute('data-theme', 'day');
        label.textContent = '☀️ Dia';
        thumbIcon.textContent = '☀️';
        localStorage.setItem('theme', 'day');
    }
}

/* ── Load saved preference ── */
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'night') {
    themeToggle.checked = true;
    applyTheme(true);
} else {
    themeToggle.checked = false;
    applyTheme(false);
}

/* ── Toggle on change ── */
themeToggle.addEventListener('change', () => {
    applyTheme(themeToggle.checked);
});
