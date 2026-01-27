var levelsBackendURL = 'http://localhost:3000/levels';

async function cargarTablaAdmin() {
    const tabla = document.getElementById('levels-table');
    if (!tabla) return; 

    tabla.innerHTML = ""; 

    try {
        const response = await fetch(levelsBackendURL);
        const niveles = await response.json();
        tabla.innerHTML = ""; 

        niveles.forEach((nivel, index) => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${nivel.id}</td>
                <td>${nivel.numbers || (index + 1)}</td>
                <td>${nivel.title}</td>
                <td>${nivel.image_url || 'Sin URL'}</td>
                <td><a href="edit-level.html?id=${nivel.id}" class="button is-info is-small">editar</a></td>
                <td><button class="button is-danger is-small" onclick="eliminarNivel(${nivel.id})">Borrar</button></td>
            `;
            tabla.appendChild(fila);
        });
    } catch (error) {
        console.error("Error al cargar tabla:", error);
    }
}

window.eliminarNivel = async function(id) {
    if (!confirm("¿Estás seguro de que quieres eliminar este nivel?")) return;

    try {
        const response = await fetch(`${levelsBackendURL}/${id}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            alert("Nivel eliminado con éxito");
            await cargarTablaAdmin(); 
        } else {
            alert("Error al eliminar del servidor");
        }
    } catch (error) {
        console.error("Error:", error);
    }
};

document.addEventListener('DOMContentLoaded', cargarTablaAdmin);
