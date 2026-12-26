// Слайдер отзывов

let reviews = [];
let currentIndex = 0;
let intervalId = null;

function renderSlide() {
    const review = reviews[currentIndex];
    document.querySelector('#review-text').textContent = review.text;
    document.querySelector('#review-author').textContent = review.author;
    document.querySelector('.review-avatar').textContent = review.avatar;
    document.querySelector('.review-stars').textContent =
        '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    document.querySelector('#review-counter').textContent =
        `${String(currentIndex + 1).padStart(2, '0')} / ${String(reviews.length).padStart(2, '0')}`;
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function startSlider() {
    if (intervalId !== null || reviews.length === 0) return;   // второй интервал не создаётся
    intervalId = setInterval(nextSlide, 5000);
}

export function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

export function setReviews(data) {
    stopSlider();
    reviews = data;
    currentIndex = 0;
    if (reviews.length === 0) return;
    renderSlide();
    startSlider();
}

// Обработчики подключаются один раз
export function initReviews() {
    const slider = document.querySelector('.reviews-slider');
    document.querySelector('#next-review').addEventListener('click', nextSlide);
    document.querySelector('#prev-review').addEventListener('click', prevSlide);
    slider.addEventListener('mouseenter', stopSlider);
    slider.addEventListener('mouseleave', startSlider);
}
