# Growing Landing

Учебный сайт-портфолио веб-разработчика: лабораторные работы курса по HTML, CSS и JavaScript.

**Сайт:** https://babanov-aktilek.github.io/Growing-Landing/

![Главная страница](screenshots/main.png)
![Проекты](screenshots/projects.png)

## Технологии

HTML5, CSS3, Vanilla JavaScript (ES Modules), Fetch API, JSON, Git, GitHub Pages. Без библиотек и фреймворков.

## Функционал

- Проекты, услуги и отзывы загружаются из JSON (`Promise.all`); состояния Loading / Empty / Error и кнопка «Повторить».
- Поиск с задержкой 300 мс, фильтры, сортировка, «Показать ещё», избранное.
- Blog из JSONPlaceholder: авторы, поиск по заголовку, фильтр автора, по 6 записей, комментарии.
- Светлая и тёмная темы, FAQ, слайдер отзывов.
- Форма с проверкой и черновиком (отправка имитируется, данные никуда не уходят).

## Запуск

1. Откройте папку проекта в VS Code.
2. Нажмите правой кнопкой на `index.html` → **Open with Live Server**.

Открывать через `file://` нельзя: модули и `fetch` работают только через HTTP-сервер.

## Структура

```text
index.html, about.html, proverka.html
css/     styles.css, about.css
data/    projects.json, services.json, reviews.json
images/  изображения проектов
js/      main.js      точка входа
         api.js       requestJSON, loadJSON
         content.js   загрузка JSON, состояния, Retry
         projects.js  проекты, фильтры, избранное
         services.js  услуги
         reviews.js   слайдер отзывов
         blog.js      Blog
         theme.js     тема
         faq.js       вопросы и ответы
         form.js      форма
         storage.js   LocalStorage и SessionStorage
         status.js    вывод состояний
         profile.js   данные о разработчике
         rest-demo.js учебные GET/POST/PUT/PATCH/DELETE
         about.js     страница «Обо мне»
```

## Проверка HTTP-методов

В Console на открытом сайте:

```js
const { demo } = await import('./js/rest-demo.js');
await demo();
```

JSONPlaceholder только имитирует изменения: на сервере они не сохраняются.

---

Разработано преподавателем Сариевым Б.И. (учебный проект). Выполнил: Актилек.
