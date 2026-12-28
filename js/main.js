// Точка входа: подключается в index.html через type="module"
import { initTheme } from './theme.js';
import { initFAQ } from './faq.js';
import { initForm } from './form.js';
import { initProfile } from './profile.js';
import { initProjects } from './projects.js';
import { initServices } from './services.js';
import { initReviews } from './reviews.js';
import { initContent, reload } from './content.js';
import { initBlog, loadBlog } from './blog.js';
import { countVisit } from './storage.js';
import {sayHello} from './hi_button.js';

async function init() {
    // 1. Обработчики событий подключаются один раз
    initProfile();
    initTheme();
    initFAQ();
    initForm();
    initProjects();      // здесь же восстанавливаются фильтры
    initServices();
    initReviews();
    initContent();
    initBlog();
    sayHello();
    document.getElementById('visits-count').textContent = `Загрузок в этой вкладке: ${countVisit()}`;

    // 2. Локальные данные и Blog грузятся независимо друг от друга
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
