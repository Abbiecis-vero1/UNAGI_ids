import CONFIG from '../config.js';
const usersBackendURL = `${CONFIG.API_URL}/users`;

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
        const name = document.getElementById("name").value.trim();
        const country = document.getElementById("country").value;
        const birthDate = document.getElementById("birthDate").value;
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword")?.value;

        //------------VALIDACIONES----------

        if(!name || !country || !birthDate || !email || !password){
            alert("Complete todos los campos.");
            return;
        }

        if(password !== confirmPassword){
            alert("las contraseñas no coinciden.");
            return;
        }

        if (password.length < 6) {
            alert("La contraseña es muy corta (mínimo 6 caracteres).");
            return;
        }

        const birth = new Date(birthDate);
        const today = new Date();

        if (birth > today) {
            alert("La fecha de nacimiento no puede ser en el futuro.");
            return;
        }

        let edad = today.getFullYear() - birth.getFullYear();
        const mes = today.getMonth() - birth.getMonth();
        if (mes < 0 || (mes === 0 && today.getDate() < birth.getDate())) {
            edad--;
        }

        if (edad < 13) {
            alert("Debes tener al menos 13 años.");
            return;
        }

        try{
            const checkResponse = await fetch(`${usersBackendURL}?email=${encodeURIComponent(email)}`);
            const checkData = await checkResponse.json();
            
            const userExists = checkData.find(user => user.email === email);

            if (userExists) {
                alert("El correo electrónico ya está registrado.");
                return;
            }

            const newUser = {
                name: name,
                country: country,
                birth_date: birthDate,
                email: email,
                password: password,
            };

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
                window.location.href = "../pages/profile.html";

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

window.createUser = createUser;
window.initLogin = initLogin;