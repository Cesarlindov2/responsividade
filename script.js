const menuToggle = document.getElementById('menu toggle');
const menuNav = document.getElementById('menuNav');

menuToggle.addEventListener('click', () => {
    menuNav.classList.toggle('is-open');

    const estaAberto = menuNav.classList.contains('is-open');
    menuToggle.setAttribute('aria-expanded',)
})