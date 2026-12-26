// Аккордеон FAQ: открыт только один вопрос

export function initFAQ() {
    const Questions = document.querySelectorAll('.faq-question');
    for (const quest of Questions) {
        quest.addEventListener('click', () => {
            const item = quest.closest('.faq-item');
            const isOpen = item.classList.contains('active');

            for (const other of Questions) {
                const otherItem = other.closest('.faq-item');
                otherItem.classList.remove('active');
                other.setAttribute('aria-expanded', String(false));
                other.querySelector('.icon').textContent = '＋';
            }

            if (!isOpen) {
                item.classList.add('active');
                quest.querySelector('.icon').textContent = '−';
                quest.setAttribute('aria-expanded', String(true));
            }
        })
    }
}
