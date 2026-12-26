// Работа с сетью: общие функции для локальных JSON и внешнего REST API

export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    // HTTP-ошибка (404, 500) не отклоняет Promise — проверяем сами
    if (!response.ok) {
        throw new Error('HTTP ' + response.status);
    }
    return response.json();
}

// Путь считается от HTML-страницы (index.html), а не от этого файла
export function loadJSON(file) {
    return requestJSON('./data/' + file);
}
