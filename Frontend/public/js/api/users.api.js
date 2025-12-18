const userBackendURL = 'http://localhost:3000/users'
console.log("hola");

mostrarPerfil();

async function mostrarPerfil(){
    try{
        const idGuardado = localStorage.getItem("usuarioID");
        if (!idGuardado) {
            console.error("No hay nadie logueado");
            return;
        }

        const response = await fetch(userBackendURL);
        const data = await response.json();
        const table = document.getElementById("perfil");

        const usuario = data.find(user => user.id == idGuardado);
        if (usuario) {
            table.innerHTML = "";
            const newPerfil = document.createElement("div");
            newPerfil.className = "box";

            newPerfil.innerHTML = `
                <h3>Perfil de Detective</h3>
                <p><strong>Nombre:</strong> ${usuario.name}</p>
                <p><strong>Email:</strong> ${usuario.email}</p>
                <p><strong>País:</strong> ${usuario.country}</p>
                <p><strong>Fecha Nac:</strong> ${usuario.birth_date.split("T")[0]}</p>
            `;
            table.appendChild(newPerfil);
        } else {
            table.innerHTML = "<p>Usuario no encontrado.</p>";
        }
    } catch(error){
        console.error("hubo un error cargando usuarios", error);
    }
}
