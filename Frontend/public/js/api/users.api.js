const usersBackendURL = 'http://localhost:3000/users';

document.addEventListener("DOMContentLoaded", () => {
    // Si existe el elemento "name", estamos en el perfil -> cargar perfil
    if (document.getElementById("name")) {
        mostrarPerfil();
    }

    // Si existe la tabla "users-table", estamos en la lista -> cargar todos
    if (document.getElementById("users-table")) {
        mostrarTodo();
    }
});

async function mostrarPerfil() {
    try {
        const idSave = localStorage.getItem("usuarioID");
        if (!idSave) {
            console.error("No hay ID de usuario en localStorage");
            return;
        }

        const response = await fetch(usersBackendURL);
        const data = await response.json();
        const user = data.find(user => user.id == idSave);

        if (user) {
            document.getElementById("name").textContent = user.name;
            document.getElementById("email").textContent = user.email;
            document.getElementById("country").textContent = user.country;
            document.getElementById("birthDate").textContent = user.birth_date.split("T")[0];
            
            const btnDelete = document.getElementById("btnDelete");
            if (btnDelete) {
                btnDelete.dataset.userId = user.id;
                btnDelete.onclick = deleteUser; 
            }

            const btnEdit = document.getElementById("btnEdit");
            if (btnEdit) {
                btnEdit.onclick = function() {
                    window.location.href = "../pages/editar_perfil.html";
                };
            }

        } else {
            console.error("Usuario no encontrado en la base de datos");
            document.getElementById("name").textContent = "Usuario no encontrado";
        }

    } catch (error) {
        console.error("Error cargando el perfil:", error);
    }
}

async function mostrarTodo(){
    try{
        const response = await fetch(usersBackendURL);
        const data = await response.json();
        const table = document.getElementById("users-table");

        data.forEach(users => {
            const newPerfil = document.createElement("tr");
            const newName = document.createElement("td");
            newName.innerHTML = users.name;
            newPerfil.appendChild(newName);

            const newEmail = document.createElement("td");
            newEmail.innerHTML = users.email;
            newPerfil.appendChild(newEmail);

            const newCountry = document.createElement("td");
            newCountry.innerHTML = users.country;
            newPerfil.appendChild(newCountry);
            
            const newDate = document.createElement("td");
            newDate.innerHTML = users.birth_date.split("T")[0];
            newPerfil.appendChild(newDate);

            const newRole = document.createElement("td");
            newRole.innerHTML = users.role;
            newPerfil.appendChild(newRole);

            table.appendChild(newPerfil);
        });
        console.log(data)
    } catch(error){
        console.error("hubo un error cargando usuarios", error);
    }
}

async function deleteUser(){
    try{
        const btnDelete = document.getElementById("btnDelete");
        const idDelete = btnDelete.dataset.userId;
        if (!idDelete) {
            alert("Error: No se encontró el ID del usuario a eliminar.");
            return;
        }
        const affirm = confirm("¿Estás seguro de que quieres eliminar tu perfil? Esta acción es irreversible.");
        if (!affirm) return;

        const response = await fetch(`${usersBackendURL}/${idDelete}`, {
            method: 'DELETE',
            headers:{
                'Content-Type': 'application/json'
            }
        });

        if(response.ok){
            alert("Perfil eliminando correctamente");
            const IdLog = localStorage.getItem("usuarioID");
            if (idDelete == IdLog) {
                localStorage.removeItem("usuarioID");
                window.location.href = "../../index.html";
            } else {
                window.location.href = "lista-usuarios.html"; 
            }
        }else{
            alert("hubo un error al eliminar");
        }
            
    } catch(error){
        console.error("Error", error);
    }
}
