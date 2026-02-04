
import CONFIG from './config.js';
  
const navbarBackendURL = `${CONFIG.API_URL}/users`;
document.addEventListener('DOMContentLoaded', () => {

  // Get all "navbar-burger" elements
  const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);

  // Add a click event on each of them
  $navbarBurgers.forEach( el => {
    el.addEventListener('click', () => {

      // Get the target from the "data-target" attribute
      const target = el.dataset.target;
      const $target = document.getElementById(target);

      // Toggle the "is-active" class on both the "navbar-burger" and the "navbar-menu"
      el.classList.toggle('is-active');
      $target.classList.toggle('is-active');

    });
  });

});

document.addEventListener("DOMContentLoaded", async () => {
    const idUser = localStorage.getItem("usuarioID");
    const userRole = localStorage.getItem("userRole");

    const btnAdmin = document.getElementById("btnAdmin");
    const navGuest = document.getElementById("nav-guest");
    const navUser = document.getElementById("nav-user");
    const navName = document.getElementById("nav-username");
    const btnLogout = document.getElementById("btnLogout");

    if (idUser) {

        if(navGuest) navGuest.style.display = "none";
        if(navUser) navUser.style.display = "flex"; 

        if (userRole === 'admin'){
            console.log("hola admin");
            if(btnAdmin) btnAdmin.style.display = "block";
        } else {
           if(btnAdmin) btnAdmin.style.display = "none";
        }
        
        try {
            const response = await fetch(`${navbarBackendURL}/${idUser}`);
            if (response.ok) {
                const user = await response.json();
                if(navName) navName.textContent = `${user.name}`;
            }
        } catch (error) {
            console.error("Error al cargar nombre en navbar:", error);
        }

    } else {
        if(navGuest) navGuest.style.display = "flex";
        if(navUser) navUser.style.display = "none";
        if(btnAdmin) btnAdmin.style.display = "none";
    }

    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            localStorage.removeItem("usuarioID");
            localStorage.removeItem("userRole");
            if (window.location.pathname.includes("/pages/")) {
                window.location.href = "../index.html";
            } else {
                window.location.href = "index.html";
            }
        });
    }
});