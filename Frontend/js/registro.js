document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.querySelector("form");
    
    form.addEventListener("submit", (e) => {
        e.preventDefault(); 

        const fullName = form.querySelector("input[name='fullname']")?.value;
        const country = form.querySelector("input[name='pais']")?.value;
        const birthDate = form.querySelector("input[name='fecha_nacimiento']")?.value;
        const email = form.querySelector("input[type='email']")?.value;
        const password = form.querySelector("input[name='password']")?.value;
        const confirmPassword = form.querySelector("input[name='confirmPassword']")?.value;

        if (!fullName || !country || !birthDate || !email || !password || !confirmPassword) {
            alert("Completa todos los campos.");
            return;
        }

        if (password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const userData = {
            fullName,
            country,
            birthDate,
            email,
            password
        };

        localStorage.setItem("Nuevo usuario", JSON.stringify(userData));

        alert("Cuenta creada con éxito!");
        window.location.href = "../pages/login.html"; 
    });
});
