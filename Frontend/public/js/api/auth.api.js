const usersBackendURL = 'http://localhost:3000/users';

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if(loginForm){
        initLogin(loginForm);
    }
    const registerForm = document.getElementById("form-register");
    if(registerForm){
        createUser(registerForm);
    }
});

async function createUser(form){
    form.addEventListener("submit", async (event) => {
        event.preventDefault(); 
        console.log("Iniciando registro...");
    
        const newUser = {
            name: document.getElementById("name").value,
            country: document.getElementById("country").value,
            birth_date: document.getElementById("birthDate").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        };

        try{
            const checkResponse = await fetch(`${usersBackendURL}?email=${encodeURIComponent(newUser.email)}`);
            const checkData = await checkResponse.json();
            
            const userExists = checkData.find(user => user.email === newUser.email);

            if (userExists) {
                alert("El correo electrónico ya está registrado.");
                return;
            }

            const response = await fetch(usersBackendURL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newUser)
            });

            if (response.ok) {
                const userCreate = await response.json();
                localStorage.setItem("usuarioID", userCreate.id);
                localStorage.setItem("userRole", userCreate.role);
                window.location.href = "../pages/perfil.html";

            } else {
                alert("Hubo un error al registrarse.");
            }
        } catch(error){
            console.error("Error:", error);
            alert("Error de conexion");
        }
    });
}

function initLogin(form){
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const userInput = document.getElementById("user").value.trim();
        const passwordInput = document.getElementById("password").value.trim();

        if (!userInput || !passwordInput) {
            alert("Por favor, ingresa tu usuario y contraseña.");
            return;
        }
        try{
            const response = await fetch(usersBackendURL);
            const users = await response.json();

            const validUser = users.find(user => 
                (user.email === userInput || user.name === userInput) && 
                user.password === passwordInput
            );
            
            if(validUser){
                console.log("login exitoso:", validUser.name);
                localStorage.setItem("usuarioID", validUser.id);
                localStorage.setItem("userRole", validUser.role);
                window.location.href = "../../index.html";
            }else{
                alert("Usuario/Email o contraseña incorrectos.");
            }
        }catch(error){
            console.error("Error al intentar iniciar sesión:", error);
            alert("Error de conexion con el servidor");
        }
    });
}