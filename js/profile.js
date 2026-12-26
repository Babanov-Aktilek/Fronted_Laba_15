// Данные о разработчике: hero, «Обо мне», статистика и навыки
const developer = {
    name: 'Актилек',
    position: 'Javascript Developer',
    city: 'Бишкек',
    email: 'aktilekscript.dev',
    projectCount: 8,
    monthsLearning: 4,
    skills: ['HTML', 'CSS', 'TypeScript', 'Git', 'Figma'],
};

export function initProfile() {
    document.querySelector('.hero-kicker').textContent = `Привет! Я ${developer.name} 👋`;
    document.querySelector('.hero-position').textContent = developer.position;
    document.querySelector('.my-city').textContent = `Город: ${developer.city}.`;
    document.querySelector('.my-email').textContent = `Email: ${developer.email}.`;
    document.querySelector('.my-isavailable').textContent = 'Открыт к новым проектам';
    document.getElementById('stat-projects').textContent = developer.projectCount;
    document.getElementById('stat-experience').textContent = developer.monthsLearning;
    document.getElementById('stat-skills').textContent = developer.skills.length;

    const tags = developer.skills.map(skill => {
        const tag = document.createElement('span');
        tag.textContent = skill;
        return tag;
    });
    document.querySelector('.pill-row').replaceChildren(...tags);
}
