const usersBackendURL = 'http://localhost:3000/users';

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("name") && !document.getElementById("form-edit")) {
        viewOneUser();
    }

    if (document.getElementById("users-table")) {
        viewAllUsers();
    }

    if(document.getElementById("form-edit")){
        initEditForm();
    }
});

// FUNCIONES PARA VISTA PERFIL DE UN USUARIO

async function viewOneUser() {
    try {
        const idSave = localStorage.getItem("usuarioID");
        if (!idSave) {
            console.error("No hay ID de usuario en localStorage");
            return;
        }

        const response = await fetch(`${usersBackendURL}/${idSave}`);
        if (!response.ok) {
            document.getElementById("name").textContent = "Usuario no encontrado";
            return;
        }
        const user = await response.json();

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
                    localStorage.removeItem("userEditID");
                    window.location.href = "../pages/edit-profile.html";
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
async function viewAllUsers() {
    try {
        const response = await fetch(usersBackendURL);
        const data = await response.json();
        const table = document.getElementById("users-table");
        
        table.innerHTML = "";

        data.forEach(user => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.country}</td>
                <td>${user.birth_date ? user.birth_date.split("T")[0] : '-'}</td>
                <td>${user.role || 'User'}</td>
                
                <td>
                    <button class="button is-info is-small" onclick="editUser(${user.id})">
                        Editar
                    </button>
                </td>

                <td>
                    <button class="button is-danger is-small" onclick="prepararBorrado(this)" data-user-id="${user.id}">
                        Borrar
                    </button>
                </td>
            `;

            table.appendChild(row);
        });

    } catch (error) {
        console.error("Hubo un error cargando usuarios", error);
    }
}

function editUser(id) {
    localStorage.setItem("userEditID", id);
    window.location.href = "../editar_perfil.html"; 
}

async function prepararBorrado(button) {
    const id = button.dataset.userId;
    const affirm = confirm(`¿Estás seguro de eliminar al usuario con ID ${id}?`);

    if (affirm) {
        try {
            const response = await fetch(`${usersBackendURL}/${id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' }
            });

            if (response.ok) {
                alert("Usuario eliminado correctamente");
                viewAllUsers();
            } else {
                alert("Error al eliminar el usuario");
            }
        } catch (error) {
            console.error("Error:", error);
        }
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
        const confirmDelete = confirm("¿Estás seguro de que quieres eliminar tu perfil? Esta acción es irreversible.");
        if (!confirmDelete) return;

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

// FUNCIONES PARA VISTA DESDE ADMIN A USUARIOS

async function viewAllUsers() {
    try {
        const response = await fetch(usersBackendURL);
        const data = await response.json();
        const table = document.getElementById("users-table");
        
        table.innerHTML = "";

        data.forEach(user => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.country}</td>
                <td>${user.birth_date ? user.birth_date.split("T")[0] : '-'}</td>
                <td>${user.role || 'User'}</td>
                
                <td>
                    <button class="button is-info is-small" onclick="editUser(${user.id})">
                        Editar
                    </button>
                </td>

                <td>
                    <button class="button is-danger is-small" onclick="deleteUserByAdmin(this)" data-user-id="${user.id}">
                        Borrar
                    </button>
                </td>
            `;

            table.appendChild(row);
        });

    } catch (error) {
        console.error("Hubo un error cargando usuarios", error);
    }
}

function editUser(id) {
    localStorage.setItem("userEditID", id);
    window.location.href = "../edit-profile.html"; 
}

async function deleteUserByAdmin(button) {
    const id = button.dataset.userId;
    const affirm = confirm(`¿Estás seguro de eliminar al usuario con ID ${id}?`);

    if (affirm) {
        try {
            const response = await fetch(`${usersBackendURL}/${id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' }
            });

            if (response.ok) {
                alert("Usuario eliminado correctamente");
                viewAllUsers();
            } else {
                alert("Error al eliminar el usuario");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// FUNCIONES PARA EDITAR USUARIO

async function initEditForm() {
    const idTarget = localStorage.getItem("userEditID") || localStorage.getItem("usuarioID");
    const idLogged = localStorage.getItem("usuarioID");

    if (!idTarget || !idLogged) {
        window.location.href = "../../index.html";
        return;
    }

    try {
        const [responseTarget, responseLogged] = await Promise.all([
            fetch(`${usersBackendURL}/${idTarget}`),
            fetch(`${usersBackendURL}/${idLogged}`)
        ]);

        const userTarget = await responseTarget.json();
        const userLogged = await responseLogged.json();

        document.getElementById("edit-name").value = userTarget.name || "";
        document.getElementById("edit-email").value = userTarget.email || "";
        document.getElementById("edit-country").value = userTarget.country || "";
        document.getElementById("edit-password").value = userTarget.password || "";
        
        if (userTarget.birth_date) {
            document.getElementById("edit-birthDate").value = userTarget.birth_date.split("T")[0];
        }
        
        if(userLogged.role === 'admin'){
            const roleContainer = document.getElementById("role-container");
            const roleSelect = document.getElementById("edit-role");

            roleContainer.style.display = "block";
            roleSelect.value = userTarget.role;
        }

        const formEdit = document.getElementById("form-edit");
        formEdit.removeEventListener("submit", handleEditSubmit); 
        formEdit.addEventListener("submit", handleEditSubmit);

    } catch (error) {
        console.error("Error cargando datos para editar:", error);
    }
}

async function handleEditSubmit(e) {
    e.preventDefault();
    
    const idTarget = localStorage.getItem("userEditID") || localStorage.getItem("usuarioID");
    const roleContainer = document.getElementById("role-container");
    const isRoleVisible = roleContainer && roleContainer.style.display !== "none";

    try {
        const dataUpdate = {
            name: document.getElementById("edit-name").value,
            country: document.getElementById("edit-country").value,
            birth_date: document.getElementById("edit-birthDate").value,
            email: document.getElementById("edit-email").value,
            password: document.getElementById("edit-password").value
        };

        if (isRoleVisible) {
            dataUpdate.role = document.getElementById("edit-role").value;
        } else {
            const oldData = await fetch(`${usersBackendURL}/${idTarget}`).then(r => r.json());
            dataUpdate.role = oldData.role;
        }

        console.log("Enviando actualización:", dataUpdate);
        
        const response = await fetch(`${usersBackendURL}/${idTarget}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dataUpdate)
        });

        if (response.ok) {
            alert("Datos actualizados correctamente!");

            if (localStorage.getItem("userEditID")) {
                localStorage.removeItem("userEditID");
                window.location.href = "admin/users-panel.html"; 
            } else {
                window.location.href = "profile.html";
            }
        } else {
            alert("Error al actualizar datos");
        }
    } catch (error) {
        console.error("Error al conectar:", error);
    }
}
