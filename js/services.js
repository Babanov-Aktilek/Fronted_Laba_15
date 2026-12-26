// Карточки услуг
import { selectService } from './form.js';

function createServiceCard(service, index) {
    const card = document.createElement('article');
    card.classList.add('service-card');
    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = service.icon;
    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('h3');
    title.textContent = service.title;
    const description = document.createElement('p');
    description.textContent = service.description;
    const arrow = document.createElement('p');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    const orderButton = document.createElement('button');
    orderButton.type = 'button';
    orderButton.classList.add('service-order-button');
    orderButton.textContent = 'Заказать услугу ↗';
    const serviceValues = {
        'Лендинги': 'landing',
        'Адаптивная вёрстка': 'responsive',
        'Интерактивность': 'interactive',
        'Веб-приложения': 'webapp'
    };
    orderButton.dataset.service = serviceValues[service.title] || '';
    card.appendChild(orderButton);
    return card;
}

function renderServices(services) {
    const list = document.querySelector('#services-list');
    list.replaceChildren();
    services.forEach((service, index) => list.appendChild(createServiceCard(service, index)));
}

// Получает данные из JSON и отрисовывает их
export function setServices(data) {
    renderServices(data);
}

// Один обработчик на весь список: работает и с карточками, созданными позже
export function initServices() {
    document.getElementById('services-list').addEventListener('click', event => {
        const orderButton = event.target.closest('[data-service]');
        if (orderButton) selectService(orderButton.dataset.service);
    });
}
