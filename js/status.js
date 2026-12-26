// Состояния раздела: loading, error, empty, success

export function setStatus(name, state, message = '') {
    const status = document.getElementById(`${name}-status`);
    const retry = document.getElementById(`${name}-retry`);
    const messages = { loading: 'Загрузка…', error: `Ошибка загрузки: ${message}`, empty: message, success: '' };

    status.textContent = messages[state];
    status.hidden = state === 'success';
    status.classList.toggle('is-error', state === 'error');
    retry.hidden = state !== 'error';
}
