const usersBackendURL = 'http://localhost:3000/users';
const btnLogin = document.getElementById("loginForm");

btnLogin.addEventListener("submit", async (e) => {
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