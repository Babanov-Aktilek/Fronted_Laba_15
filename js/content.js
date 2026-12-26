// Загрузка локальных JSON: проекты, услуги, отзывы
import { loadJSON } from './api.js';
import { setStatus } from './status.js';
import { setProjects } from './projects.js';
import { setServices } from './services.js';
import { setReviews, stopSlider } from './reviews.js';

const sections = {
    projects: {
        set: setProjects,
        empty: 'Проектов пока нет.',
        elements: '#projects-list, #count, #show-more, #empty-state',
    },
    services: { set: setServices, empty: 'Услуг пока нет.', elements: '#services-list' },
    reviews: { set: setReviews, empty: 'Отзывов пока нет.', elements: '.reviews-slider' },
};

let loading = false;

function setVisible(section, visible) {
    document.querySelectorAll(section.elements).forEach(element => { element.hidden = !visible; });
}

function loadContent() {
    // Три запроса идут одновременно; порядок результатов = порядку в массиве
    return Promise.all([
        loadJSON('projects.json'),
        loadJSON('services.json'),
        loadJSON('reviews.json'),
    ]);
}

export async function reload() {
    if (loading) return;                       // защита от повторных запросов
    loading = true;
    const retryButtons = document.querySelectorAll('.content-retry');
    retryButtons.forEach(button => { button.disabled = true; });
    stopSlider();

    Object.entries(sections).forEach(([name, section]) => {
        setVisible(section, false);
        setStatus(name, 'loading');
    });

    try {
        const [projects, services, reviews] = await loadContent();
        const data = { projects, services, reviews };

        Object.entries(sections).forEach(([name, section]) => {
            const isEmpty = data[name].length === 0;
            setVisible(section, !isEmpty);
            section.set(data[name]);
            setStatus(name, isEmpty ? 'empty' : 'success', section.empty);
        });
    } catch (error) {
        console.warn('Локальные данные не загружены:', error.message);
        Object.entries(sections).forEach(([name, section]) => {
            setVisible(section, false);
            setStatus(name, 'error', error.message);
        });
    } finally {
        loading = false;
        retryButtons.forEach(button => { button.disabled = false; });
    }
}

export function initContent() {
    document.querySelectorAll('.content-retry')
        .forEach(button => button.addEventListener('click', reload));
}
