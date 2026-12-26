// Работа с LocalStorage и SessionStorage

export function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (error) {
        console.warn(`Повреждённые данные в ключе ${key}`);
        return fallback;
    }
}

export function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Счётчик загрузок страницы в текущей вкладке
export function countVisit() {
    const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
    sessionStorage.setItem('visits', String(visits));
    return visits;
}
