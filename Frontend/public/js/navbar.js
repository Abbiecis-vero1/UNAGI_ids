const navbarBackendURL = 'http://localhost:3000/users';

document.addEventListener("DOMContentLoaded", async () => {
    const idUser = localStorage.getItem("usuarioID");
    
    const navGuest = document.getElementById("nav-guest");
    const navUser = document.getElementById("nav-user");
    const navName = document.getElementById("nav-username");
    const btnLogout = document.getElementById("btnLogout");

    if (idUser) {

        if(navGuest) navGuest.style.display = "none";
        if(navUser) navUser.style.display = "flex"; 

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
    }

    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            localStorage.removeItem("usuarioID");
            if (window.location.pathname.includes("/pages/")) {
                window.location.href = "../index.html";
            } else {
                window.location.href = "index.html";
            }
        });
    }
});