document.addEventListener("DOMContentLoaded", () => {
    
    const btnLogin = document.querySelector(".btn");
    const inputs = document.querySelectorAll("input");

    btnLogin.addEventListener("click", () => {
        const emailOrUser = inputs[0].value.trim();
        const password = inputs[1].value.trim();

        if (!emailOrUser || !password) {
            alert("Es necesario que completes todos los campos.");
            return;
        }

        const savedUser = JSON.parse(localStorage.getItem("Nuevo uuario"));

        if (!savedUser) {
            alert("No hay ninguna cuenta registrada. Registrate primero.");
            return;
        }

        if (
            (emailOrUser === savedUser.email || emailOrUser === savedUser.fullName) &&
            password === savedUser.password
        ) {
            alert("Inicio de sesión exitoso!");
            window.location.href = "../pages/home.html"; 
        } else {
            alert("Email/usuario o contraseña incorrectos.");
        }
    });
});
