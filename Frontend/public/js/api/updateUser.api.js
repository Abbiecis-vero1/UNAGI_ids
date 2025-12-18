const userBackendURL = 'http://localhost:3000/users';

async function cargarData() {
    const idUser = localStorage.getItem("usuarioID");
    if (!idUser) {
        window.location.href = "../../index.html";
        return;
    }
    try{
        const response = await fetch(`${userBackendURL}/${idUser}`);
        const user = await response.json();

        document.getElementById("edit-name").value = user.name;
        document.getElementById("edit-email").value = user.email;
        document.getElementById("edit-country").value = user.country;
        if (user.birth_date) {
            document.getElementById("edit-birthDate").value = user.birth_date.split("T")[0];
        } else {
            document.getElementById("edit-birthDate").value = "";
        }
        document.getElementById("edit-password").value = user.password;

    } catch(error){
        console.log("error cargando datos:", error);
    }
}

const formEdit = document.getElementById("form-edit");

formEdit.addEventListener("submit", async (e) => {
    e.preventDefault();

    const idUser = localStorage.getItem("usuarioID");

    try{
        const dataUpdate = {
            name: document.getElementById("edit-name").value,
            country: document.getElementById("edit-country").value,
            birth_date: document.getElementById("edit-birthDate").value,
            email: document.getElementById("edit-email").value,
            password: document.getElementById("edit-password").value
        };

        const response = await fetch(`${userBackendURL}/${idUser}`,{
            method: 'PUT',
            headers: {
                'Content-Type':'application/json'
            },
            body: JSON.stringify(dataUpdate)
        });
        if(response.ok){
            alert("Datos actualizados correctamente!");
            window.location.href = "perfil.html";
        }else{
            alert("Error al actualizar datos");
        }
    } catch(error){
        console.error("Error al conecta:", error);
    }
});

cargarData();