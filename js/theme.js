// Светлая и тёмная тема

export function initTheme() {
    const button = document.querySelector('.theme-toggle');
    const heroTitle = document.querySelector('#hero-title');
    // Запоминаем исходную разметку заголовка (перенос строки и цветное слово)
    const lightTitle = [...heroTitle.childNodes].map(node => node.cloneNode(true));

    function applyTheme(isDark) {
        document.body.classList.toggle('dark', isDark);
        button.textContent = isDark ? '☀' : '☾';
        if (isDark) {
            heroTitle.textContent = 'Разработка современных сайтов';
        } else {
            heroTitle.replaceChildren(...lightTitle.map(node => node.cloneNode(true)));
        }
        button.setAttribute('aria-pressed', String(isDark));
        button.setAttribute('aria-label',
            isDark ? 'Переключить на светлую тему' : 'Переключить на темную тему');
    }

    applyTheme(localStorage.getItem('theme') === 'dark');
    button.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark');
        applyTheme(isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}
