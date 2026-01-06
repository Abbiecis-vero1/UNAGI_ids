const userBackendURL = 'http://localhost:3000/users';

function obtenerIdObjetivo() {
    const idEdit = localStorage.getItem("userEditID");
    
    if (idEdit) {
        return idEdit;
    } else {
        return localStorage.getItem("usuarioID");
    }
}

async function cargarData() {
    const idTarget = obtenerIdObjetivo();
    const idLogged = localStorage.getItem("usuarioID");

    if (!idTarget || !idLogged) {
        window.location.href = "../../index.html";
        return;
    }
    try{
        const [responseTarget, responseLogged] = await Promise.all([
            fetch(`${userBackendURL}/${idTarget}`),
            fetch(`${userBackendURL}/${idLogged}`)
        ]);

        const userTarget = await responseTarget.json();
        const userLogged = await responseLogged.json();

        document.getElementById("edit-name").value = userTarget.name;
        document.getElementById("edit-email").value = userTarget.email;
        document.getElementById("edit-country").value = userTarget.country;
        if (userTarget.birth_date) {
            document.getElementById("edit-birthDate").value = userTarget.birth_date.split("T")[0];
        } else {
            document.getElementById("edit-birthDate").value = "";
        }
        document.getElementById("edit-password").value = userTarget.password;

        if(userLogged.role === 'admin'){
            const roleContainer = document.getElementById("role-container");
            const roleSelect = document.getElementById("edit-role");

            roleContainer.style.display = "block";
            roleSelect.value = userTarget.role;
        }
    } catch(error){
        console.log("error cargando datos:", error);
    }
}

const formEdit = document.getElementById("form-edit");

formEdit.addEventListener("submit", async (e) => {
    e.preventDefault();
    const idUser = obtenerIdObjetivo();
    const roleContainer = document.getElementById("role-container");
    const isRoleVisible = roleContainer.style.display !== "none";

    try{
        const dataUpdate = {
            name: document.getElementById("edit-name").value,
            country: document.getElementById("edit-country").value,
            birth_date: document.getElementById("edit-birthDate").value,
            email: document.getElementById("edit-email").value,
            password: document.getElementById("edit-password").value
        };

        if(isRoleVisible){
            dataUpdate.role = document.getElementById("edit-role").value;
        }else{
            const oldData = await fetch(`${userBackendURL}/${idUser}`).then(r => r.json());
            dataUpdate.role = oldData.role;
        }
        console.log("Datos que se van a enviar:", dataUpdate);
        
        const response = await fetch(`${userBackendURL}/${idUser}`,{
            method: 'PUT',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify(dataUpdate)
        });
        if(response.ok){
            alert("Datos actualizados correctamente!");
            if (localStorage.getItem("userEditID")) {
                localStorage.removeItem("userEditID");
                window.location.href = "admin/admin.html";
            } else {
                window.location.href = "perfil.html";
            }
        }else{
            alert("Error al actualizar datos");
        }
    } catch(error){
        console.error("Error al conecta:", error);
    }
});

cargarData();