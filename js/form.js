// Контактная форма: проверка, телефон, черновик, имитация отправки

export function initForm() {
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const phoneInput = document.getElementById('contact-phone');
    const serviceInput = document.getElementById('contact-service');
    const messageInput = document.getElementById('contact-message');
    const agreementInput = document.getElementById('contact-checkbox');
    const messageCounter = document.getElementById('message-counter');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const phoneError = document.getElementById('phone-error');
    const serviceError = document.getElementById('service-error');
    const messageError = document.getElementById('message-error');
    const agreementError = document.getElementById('checkbox-error');

    // Регулярные выражения из теории.
    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+996\d{9}$/;

    // Общая функция вывода ошибки под полем.
    function showResult(input, errorElement, message = '') {
        const hasError = message !== '';
        errorElement.textContent = message;
        input.classList.toggle('is-invalid', hasError);
        input.classList.toggle('is-valid', !hasError);
        input.setAttribute('aria-invalid', String(hasError));
        return !hasError;
    }

    // Задание 08. Проверка имени.
    function validateName() {
        const value = nameInput.value.trim();
        const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
        let error = '';
        if (!value) error = 'Введите имя.';
        else if (value.length < 2 || value.length > 50) error = 'Имя должно содержать от 2 до 50 символов.';
        else if (!nameRe.test(value)) error = 'Используйте только буквы, пробелы и дефисы.';
        return showResult(nameInput, nameError, valid ? '' : error);
    }

    // Задание 09. Проверка email.
    function validateEmail() {
        const valid = emailRe.test(emailInput.value.trim());
        return showResult(emailInput, emailError, valid ? '' : 'Введите корректный email, например student@example.com.');
    }

    // Задания 10–11. Нормализация и проверка телефона.
    function getPhoneDigits(value) {
        let digits = value.replace(/\D/g, '');
        if (digits.startsWith('996')) digits = digits.slice(3);
        else if (digits.startsWith('0')) digits = digits.slice(1);
        return digits.slice(0, 9);
    }

    function formatPhone(value) {
        const digits = getPhoneDigits(value);
        if (!digits) return '';

        let result = `+996 (${digits.slice(0, 3)}`;
        if (digits.length >= 3) result += ')';
        if (digits.length > 3) result += ` ${digits.slice(3, 6)}`;
        if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
        return result;
    }

    phoneInput.addEventListener('input', () => {
        const oldValue = phoneInput.value;
        const formatted = formatPhone(oldValue);
        phoneInput.value = formatted;
        phoneInput.setSelectionRange(formatted.length, formatted.length);
        if (phoneInput.value) validatePhone();
        else showResult(phoneInput, phoneError, '');
    });

    // Удаление цифры при Backspace рядом с автоматически добавленным разделителем.
    phoneInput.addEventListener('keydown', event => {
        if (event.key !== 'Backspace') return;
        const start = phoneInput.selectionStart;
        const end = phoneInput.selectionEnd;
        if (start !== end || start === 0) return;
        const previousChar = phoneInput.value[start - 1];
        if (/[\s()-]/.test(previousChar)) {
            event.preventDefault();
            const digits = getPhoneDigits(phoneInput.value);
            const digitsBeforeCursor = getPhoneDigits(phoneInput.value.slice(0, start)).length;
            const nextDigits = digits.slice(0, Math.max(0, digitsBeforeCursor - 1)) + digits.slice(digitsBeforeCursor);
            phoneInput.value = formatPhone(nextDigits);
            phoneInput.setSelectionRange(phoneInput.value.length, phoneInput.value.length);
            phoneInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    });

    function validatePhone() {
        const normalizedPhone = phoneInput.value.trim().replace(/[\s()-]/g, '');
        const valid = phoneRe.test(normalizedPhone);
        return showResult(phoneInput, phoneError, valid ? '' : 'Введите номер Кыргызстана: +996 и 9 цифр.');
    }

    // Задание 12. Услуга, сообщение и согласие.
    function validateService() {
        const valid = serviceInput.value !== '';
        return showResult(serviceInput, serviceError, valid ? '' : 'Выберите услугу.');
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        const valid = value.length >= 10 && value.length <= 500;
        let error = '';
        if (value.length < 10) error = 'Сообщение должно содержать минимум 10 символов.';
        else if (value.length > 500) error = 'Сообщение не должно превышать 500 символов.';
        return showResult(messageInput, messageError, valid ? '' : error);
    }

    function validateAgreement() {
        const valid = agreementInput.checked;
        agreementError.textContent = valid ? '' : 'Необходимо согласиться на обработку данных.';
        agreementInput.classList.toggle('is-invalid', !valid);
        agreementInput.setAttribute('aria-invalid', String(!valid));
        return valid;
    }

    function updateMessageCounter() {
        messageCounter.textContent = `${messageInput.value.length} / 500`;
    }

    messageInput.addEventListener('input', () => {
        updateMessageCounter();
        if (messageInput.value.trim().length > 0) validateMessage();
    });

    serviceInput.addEventListener('change', validateService);
    agreementInput.addEventListener('change', validateAgreement);
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('blur', validatePhone);

    // ЛБ №14, задание 12: имитация отправки через Promise
    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) resolve('Заявка принята!');
                else reject(new Error('Ошибка отправки'));
            }, 2000);
        });
    }

    // Задание 14: состояния интерфейса
    const formStatus = document.querySelector('#form-status');
    const spinner = formStatus.querySelector('.spinner');
    const statusText = document.querySelector('#status-text');
    const sendBtn = document.querySelector('#send-btn');

    function setState(type, message = '') {
        formStatus.classList.remove('loading', 'success', 'error');
        formStatus.classList.add(type);
        formStatus.hidden = false;
        spinner.hidden = type !== 'loading';
        statusText.textContent = message;
        sendBtn.disabled = type === 'loading';
    }

    function setFieldsDisabled(disabled) {
        [nameInput, emailInput, phoneInput, serviceInput, messageInput, agreementInput]
            .forEach(field => { field.disabled = disabled; });
    }

    function clearValidation() {
        [
            [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
            [serviceInput, serviceError], [messageInput, messageError]
        ].forEach(([input, errorElement]) => {
            input.classList.remove('is-invalid', 'is-valid');
            input.removeAttribute('aria-invalid');
            errorElement.textContent = '';
        });
        agreementInput.classList.remove('is-invalid');
        agreementInput.removeAttribute('aria-invalid');
        agreementError.textContent = '';
    }

    // Задание 13: асинхронный submit (единственный обработчик)
    let sending = false;

    contactForm.addEventListener('submit', async event => {
        event.preventDefault();
        if (sending) return;

        const checks = [validateName(), validateEmail(), validatePhone(),
            validateService(), validateMessage(), validateAgreement()];
        if (!checks.every(Boolean)) {
            setState('error', 'Проверьте поля формы: найдены ошибки.');
            return;
        }

        const data = Object.fromEntries(new FormData(contactForm));   // до блокировки полей
        console.log('Данные формы (демонстрация):', data);

        sending = true;
        setFieldsDisabled(true);
        setState('loading', 'Отправляем...');
        try {
            const result = await sendForm(Math.random() > 0.3);       // около 70 % успеха
            contactForm.reset();
            clearValidation();
            updateMessageCounter();
            localStorage.removeItem('draft');
            setState('success', result);
        } catch (error) {
            setState('error', error.message);                         // данные остаются
        } finally {
            sending = false;
            sendBtn.disabled = false;
            setFieldsDisabled(false);
        }
    });

    // ЛБ №14, задание 05: черновик сообщения
    messageInput.value = localStorage.getItem('draft') ?? '';
    messageInput.addEventListener('input', () => {
        localStorage.setItem('draft', messageInput.value);
    });

    // Начальное состояние счётчика сообщения.
    updateMessageCounter();
}

// Кнопка «Заказать услугу» выбирает услугу в форме
export function selectService(value) {
    const select = document.getElementById('contact-service');
    if (select.disabled) return;                 // форма сейчас отправляется
    select.value = value;
    select.dispatchEvent(new Event('change'));   // запускает проверку поля
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('contact-name').focus({ preventScroll: true });
}
