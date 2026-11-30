
const themeToggle = document.getElementById('theme');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light' || savedTheme === 'dark') {
    root.dataset.theme = savedTheme;
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', root.dataset.theme);
    });
}
