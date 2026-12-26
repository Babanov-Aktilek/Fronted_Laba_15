// Blog: публикации, авторы и комментарии из JSONPlaceholder
import { requestJSON } from './api.js';
import { setStatus } from './status.js';

const BASE = 'https://jsonplaceholder.typicode.com';
const STEP = 6;

let posts = [];
let users = [];
let limit = STEP;
let loading = false;
const cards = new Map();   // id публикации -> карточка (комментарии не теряются при перерисовке)

function createElement(tag, className, text = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function createBlogCard(post, author) {
    const card = createElement('article', 'blog-card');
    const button = createElement('button', 'category blog-comments-button', 'Читать подробнее');
    const area = createElement('div', 'blog-comments');
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    area.hidden = true;
    area.setAttribute('aria-live', 'polite');

    let commentsLoading = false;
    let commentsLoaded = false;

    button.addEventListener('click', async () => {
        if (commentsLoading) return;                 // второй такой же запрос не запускаем

        if (commentsLoaded) {                        // уже загружены: только открыть/скрыть
            area.hidden = !area.hidden;
            button.textContent = area.hidden ? 'Читать подробнее' : 'Скрыть комментарии';
            button.setAttribute('aria-expanded', String(!area.hidden));
            return;
        }

        commentsLoading = true;
        button.disabled = true;
        area.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        area.replaceChildren(createElement('p', '', 'Загрузка комментариев…'));

        try {
            const comments = await requestJSON(`${BASE}/posts/${post.id}/comments`);
            commentsLoaded = true;
            const items = comments.map(comment => {
                const item = createElement('div', 'blog-comment');
                item.append(createElement('strong', '', comment.name), createElement('p', '', comment.body));
                return item;
            });
            area.replaceChildren(...(items.length ? items : [createElement('p', '', 'Комментариев пока нет.')]));
            button.textContent = 'Скрыть комментарии';
        } catch (error) {
            area.replaceChildren(createElement('p', 'is-error', `Ошибка: ${error.message}`));
            button.textContent = 'Повторить';
        } finally {
            commentsLoading = false;
            button.disabled = false;
        }
    });

    card.append(
        createElement('h3', '', post.title),
        createElement('p', 'blog-card__text', post.body),
        createElement('p', 'blog-card__author', author?.name ?? 'Неизвестный автор'),
        button,
        area,
    );
    return card;
}

function filterPosts(items, query, authorId) {
    return items.filter(post =>
        post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
        (authorId === 'all' || post.userId === Number(authorId))
    );
}

function renderBlog() {
    const query = document.getElementById('blog-search').value;
    const authorId = document.getElementById('blog-author').value;
    const filtered = filterPosts(posts, query, authorId);

    const visible = filtered.slice(0, limit).map(post => {
        if (!cards.has(post.id)) {
            const author = users.find(user => user.id === post.userId);
            cards.set(post.id, createBlogCard(post, author));
        }
        return cards.get(post.id);
    });

    document.getElementById('blog-list').replaceChildren(...visible);
    document.getElementById('blog-more').hidden = limit >= filtered.length;

    if (filtered.length === 0) {
        setStatus('blog', 'empty', posts.length === 0 ? 'Публикаций пока нет.' : 'Ничего не найдено.');
    } else {
        setStatus('blog', 'success');
    }
}

function fillAuthors() {
    const all = new Option('Все авторы', 'all');
    const options = users.map(user => new Option(user.name, user.id));
    document.getElementById('blog-author').replaceChildren(all, ...options);
}

function setControlsDisabled(disabled) {
    ['blog-search', 'blog-author', 'blog-retry'].forEach(id => {
        document.getElementById(id).disabled = disabled;
    });
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    setControlsDisabled(true);
    document.getElementById('blog-list').replaceChildren();
    document.getElementById('blog-more').hidden = true;
    setStatus('blog', 'loading');

    try {
        [posts, users] = await Promise.all([
            requestJSON(`${BASE}/posts`),
            requestJSON(`${BASE}/users`),
        ]);
        cards.clear();
        limit = STEP;
        fillAuthors();
        renderBlog();
    } catch (error) {
        console.warn('Blog не загружен:', error.message);
        setStatus('blog', 'error', error.message);
    } finally {
        loading = false;
        setControlsDisabled(false);
    }
}

export function initBlog() {
    const resetAndRender = () => { limit = STEP; renderBlog(); };
    document.getElementById('blog-search').addEventListener('input', resetAndRender);
    document.getElementById('blog-author').addEventListener('change', resetAndRender);
    document.getElementById('blog-more').addEventListener('click', () => { limit += STEP; renderBlog(); });
    document.getElementById('blog-retry').addEventListener('click', loadBlog);
}
