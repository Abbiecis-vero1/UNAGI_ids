const burger = document.getElementById('nav-burger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    if (burger && sidebar && overlay) {
        burger.classList.toggle('is-active');
        sidebar.classList.toggle('is-active');
        overlay.classList.toggle('is-active');
    }
}

if (burger) burger.addEventListener('click', toggleMenu);
if (overlay) overlay.addEventListener('click', toggleMenu);

