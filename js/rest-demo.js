// Учебный модуль: GET, POST, PUT, PATCH, DELETE на JSONPlaceholder.
// Сайт его НЕ импортирует. Запуск из Console:
//   const { demo } = await import('./js/rest-demo.js'); await demo();

const BASE = 'https://jsonplaceholder.typicode.com/posts';
const headers = { 'Content-Type': 'application/json; charset=UTF-8' };
const post = { title: 'Demo', body: 'Text', userId: 1 };

async function send(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    console.log(options.method ?? 'GET', response.status, data);
}

export async function demo() {
    try {
        await send(`${BASE}/1`);                                                               // 200
        await send(BASE, { method: 'POST', headers, body: JSON.stringify(post) });             // 201
        await send(`${BASE}/1`, { method: 'PUT', headers, body: JSON.stringify({ id: 1, ...post }) });
        await send(`${BASE}/1`, { method: 'PATCH', headers, body: JSON.stringify({ title: 'New' }) });
        await send(`${BASE}/1`, { method: 'DELETE' });                                         // 200
    } catch (error) {
        console.error('Ошибка демонстрации:', error.message);
    }
}
