const userBackendURL = 'http://localhost:3000/users';
const form = document.getElementById("form-register");
console.log("hola");
form.addEventListener("submit", createUser);

async function createUser(event){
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
        const response = await fetch(userBackendURL, {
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
}
