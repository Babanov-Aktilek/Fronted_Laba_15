// Проекты: поиск, фильтры, сортировка, избранное, «Показать ещё»
import { readStorage, writeStorage } from './storage.js';

let projects = [];          // единственный массив: заполняется из projects.json

// ===== Задание 7. createProjectCard(project): одна функция — одна карточка =====
const categoryNames = { landing: 'Лендинг', shop: 'Магазин', app: 'Приложение' };

function createProjectCard(project) {
    // 1. Контейнер карточки
    const card = document.createElement('article');
    card.classList.add('project-card');

    // 2. Изображение (+ бейдж категории)
    const media = document.createElement('div');
    media.classList.add('project-card__media');
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.title;
    img.loading = 'lazy';
    img.classList.add('project-card__image');
    const badge = document.createElement('span');
    badge.classList.add('project-card__badge');
    badge.textContent = categoryNames[project.category];
    media.appendChild(img);
    media.appendChild(badge);

    // 3. Название и описание
    const body = document.createElement('div');
    body.classList.add('project-card__body');
    const title = document.createElement('h3');
    title.classList.add('project-card__title');
    title.textContent = project.title;
    const desc = document.createElement('p');
    desc.classList.add('project-card__desc');
    desc.textContent = project.description;

    // 4. Теги технологий — из массива project.technologies
    const techList = document.createElement('div');
    techList.classList.add('project-card__techs');
    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.classList.add('tech-tag');
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    // 5. Рейтинг и год
    const footer = document.createElement('div');
    footer.classList.add('project-card__footer');
    const rating = document.createElement('span');
    rating.classList.add('project-card__rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    rating.setAttribute('aria-label', `Рейтинг: ${project.rating} из 5`);
    const year = document.createElement('span');
    year.classList.add('project-card__year');
    year.textContent = project.year;
    footer.appendChild(rating);
    footer.appendChild(year);

    // 6. Собираем карточку и возвращаем готовый элемент
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(footer);
    card.appendChild(media);
    card.appendChild(body);


    // ЛБ №14, задание 07: кнопка «Избранное»
    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.classList.add('favorite-button');
    heart.dataset.id = project.id;
    heart.textContent = isFavorite ? '♥' : '♡';
    heart.setAttribute('aria-pressed', String(isFavorite));
    heart.setAttribute('aria-label', `Избранное: ${project.title}`);
    heart.addEventListener('click', () => toggleFavorite(project.id));
    card.appendChild(heart);

    return card;
}


// ===== Задание 8. renderProjects(projects, limit = 4): динамический вывод =====
function renderProjects(projects, limit = 4) {
    const list = document.getElementById('projects-list');

    // 1. Очищаем контейнер перед выводом (иначе карточки задублируются)
    list.textContent = '';

    // 2. Берём первые limit проектов
    const visibleProjects = projects.slice(0, limit);

    // 3. Создаём и добавляем карточки
    visibleProjects.forEach(project => {
        const card = createProjectCard(project);
        list.appendChild(card);
    });
}

// ===== Задание 9. filterProjects(projects, category = 'all'): категории =====
function filterProjects(projects, category = 'all') {
    if (category === 'all') {
        return projects;
    }
    return projects.filter(project => project.category === category);
}

// ===== Задание 10. filterByTechnology(projects, technology = 'all'): технологии =====
function filterByTechnology(projects, technology = 'all') {
    if (technology === 'all') {
        return projects;
    }
    // includes() в массиве сравнивает значения точно: 'React' найдётся, 'react' — нет
    return projects.filter(project => project.technologies.includes(technology));
}

// ===== Задание 11. sortProjects(projects, sortBy = 'default'): сортировка =====
function sortProjects(projects, sortBy = 'default') {
    // 1. Копия массива через Spread: sort() меняет массив, а оригинал должен остаться
    const result = [...projects];

    // 2. Сортируем по выбранному критерию
    switch (sortBy) {
        case 'name-asc':    // По названию (А → Я)
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'name-desc':   // По названию (Я → А)
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'rating-desc': // По рейтингу (высокий → низкий)
            result.sort((a, b) => b.rating - a.rating);
            break;
        case 'year-desc':   // По году (новые → старые)
            result.sort((a, b) => b.year - a.year);
            break;
        default:            // Без сортировки: исходный порядок
            break;
    }
    return result;
}

// ===== Единое состояние (задания 13 и 15) =====
let query = "";   
let category = 'all';      // all | landing | shop | app
let technology = 'all';    // all | HTML | CSS | JavaScript | React
let sortBy = 'default';    // default | name-asc | name-desc | rating-desc | year-desc
let limit = 4;             // сколько проектов показываем
const LIMIT_STEP = 4;

// Избранное хранит только ID проектов
const storedFavorites = readStorage('favorites', []);
let favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
let onlyFavorites = false;

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    writeStorage('favorites', favorites);
    updateFavoritesCounter();
    updateProjects();
    // Карточки созданы заново: возвращаем фокус на то же сердечко
    document.querySelector(`.favorite-button[data-id="${id}"]`)?.focus({ preventScroll: true });
}

function setFavoritesMode(isOn) {
    const button = document.getElementById('favorites-filter');
    onlyFavorites = isOn;
    button.classList.toggle('active', isOn);
    button.setAttribute('aria-pressed', String(isOn));
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(project => favorites.includes(project.id))
        : items;
}

function updateFavoritesCounter() {
    document.getElementById('favorites-count').textContent = favorites.length;
}

// Задание 04: фильтры и сортировка
function saveFilters() {
    writeStorage('filters', { category, technology, sortBy });
}

// ===== Задание 12. updateCounter(count): счётчик =====
function getProjectWord(n) {
    const lastTwo = n % 100;
    const last = n % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return 'проектов';
    if (last === 1) return 'проект';
    if (last >= 2 && last <= 4) return 'проекта';
    return 'проектов';
}

function updateCounter(count) {
    const counter = document.getElementById('count');
    const shown = Math.min(count, limit); // показано — меньшее из «найдено» и «лимит»
    counter.textContent = `Найдено: ${count} ${getProjectWord(count)} из ${projects.length} · Показано: ${shown}`;
}

// ===== Задание 14. updateEmptyState(projects): Empty State и кнопка «Показать ещё» =====
function updateEmptyState(projects) {
    const emptyState = document.getElementById('empty-state');
    const showMoreBtn = document.getElementById('show-more');

    const isEmpty = projects.length === 0;
    // Сообщение видно только когда проектов нет
    emptyState.classList.toggle('hidden', !isEmpty);
    // Кнопка скрыта, если все найденные проекты уже показаны (в том числе при нуле)
    showMoreBtn.classList.toggle('hidden', limit >= projects.length);
}

// ===== Задание 15. updateProjects(): конвейер, каждый этап получает результат предыдущего =====
function updateProjects() {
    if (projects.length === 0) return;                  // данные ещё не загружены

    let result = projects;                              // 1. исходные данные
    result = searchProjects(result, query);
    result = filterProjects(result, category);          // 2. по категории
    result = filterByTechnology(result, technology);    // 3. по технологии
    result = sortProjects(result, sortBy);              // 4. сортировка (копия)
    result = filterFavorites(result);                   // ЛБ №14: только избранное

    renderProjects(result, limit);                      // 5. карточки с учётом limit
    updateCounter(result.length);                       // 6. счётчик
    updateEmptyState(result);                           // 7. пустое состояние и кнопка
}

// ===== Задание 13. showMore(): 4 → 8 → 12 =====
function showMore() {
    limit += LIMIT_STEP;
    updateProjects();
}

// Задания 02–05. Поиск по названию, описанию и технологиям.
const searchInput = document.getElementById('project-search');
const clearSearchBtn = document.getElementById('clear-search');

function searchProjects(projects, query = '') {
    const searchQuery = query.toLowerCase().trim();
    if (searchQuery === '') return projects;

    return projects.filter(project =>
        project.title.toLowerCase().includes(searchQuery) ||
        project.description.toLowerCase().includes(searchQuery) ||
        project.technologies.some(technology =>
            technology.toLowerCase().includes(searchQuery)
        )
    );
}



// ЛБ №14, задание 11: Debounce
function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}

// Получает массив из JSON и отрисовывает карточки
export function setProjects(data) {
    projects = data;
    updateProjects();
}

// Подключает все обработчики один раз и восстанавливает фильтры до первого рендера
export function initProjects() {
    const categoryBtns = document.querySelectorAll('.category[data-category]');   // без кнопки «Избранное»
    const techSelect = document.getElementById('tech');
    const sortSelect = document.getElementById('sort');
    const searchInput = document.getElementById('project-search');
    // Категории (click): читаем data-category, переключаем active
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            category = btn.dataset.category;
            categoryBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            limit = LIMIT_STEP;                 // при смене фильтра лимит сбрасывается
            saveFilters();
            if (category === 'all') setFavoritesMode(false);   // «Все» выключает «Избранное»
            updateProjects();
        });
    });

    // Технология (change)
    techSelect.addEventListener('change', () => {
        technology = techSelect.value;
        limit = LIMIT_STEP;
        saveFilters();
        updateProjects();
    });

    // Сортировка (change): фильтры не сбрасываются, потому что они хранятся в состоянии
    sortSelect.addEventListener('change', () => {
        sortBy = sortSelect.value;
        limit = LIMIT_STEP;
        saveFilters();
        updateProjects();
    });

    // Показать ещё (click)
    document.getElementById('show-more').addEventListener('click', showMore);

    // ЛБ №14, задание 08: режим «Избранное»
    const favoritesBtn = document.getElementById('favorites-filter');
    favoritesBtn.addEventListener('click', () => {
        setFavoritesMode(!onlyFavorites);
        limit = LIMIT_STEP;
        updateProjects();
    });

    // ЛБ №14, задание 04: восстановление фильтров (только допустимые значения)
    function restoreFilters() {
        const saved = readStorage('filters', {});
        const hasOption = (select, value) => [...select.options].some(option => option.value === value);

        if ([...categoryBtns].some(btn => btn.dataset.category === saved.category)) category = saved.category;
        if (hasOption(techSelect, saved.technology)) technology = saved.technology;
        if (hasOption(sortSelect, saved.sortBy)) sortBy = saved.sortBy;

        categoryBtns.forEach(btn => {
            const isActive = btn.dataset.category === category;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });
        techSelect.value = technology;
        sortSelect.value = sortBy;
    }

    const delayedUpdate = debounce(updateProjects, 300);   // создаётся один раз

    searchInput.addEventListener('input', () => {
        query = searchInput.value;                          // State обновляется сразу
        limit = LIMIT_STEP;
        if (query === '') {                                 // очистка — без задержки
            delayedUpdate.cancel();
            updateProjects();
        } else {
            delayedUpdate();
        }
    });

    clearSearchBtn.addEventListener('click', () => {
        delayedUpdate.cancel();
        searchInput.value = '';
        query = '';
        limit = LIMIT_STEP;
        updateProjects();
        searchInput.focus();
    });

    restoreFilters();
    updateFavoritesCounter();
}
