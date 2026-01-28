const burger = document.getElementById('nav-burger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    burger.classList.toggle('is-active');
    sidebar.classList.toggle('is-active');
    overlay.classList.toggle('is-active');
}

burger.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);