export async function sayHello() {
const name_input = document.querySelector('#visitor-name');
const btn = document.querySelector('#greet-button');
const message = document.querySelector('#greeting-message');
name_input.addEventListener('input', () => {
    name = name_input.value;
})
btn.addEventListener('click', () => {
    message.textContent = `Привет, ${name}!`;
})
}