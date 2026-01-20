const burger = document.getElementById('nav-burger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

// Lógica del menú
function toggleMenu() {
    burger.classList.toggle('is-active');
    sidebar.classList.toggle('is-active');
    overlay.classList.toggle('is-active');
}

burger.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// --- LÓGICA PARA CARGAR NIVELES ---
const levelsBackendURL = 'http://localhost:3000/api/levels';

async function cargarNivelesEnPanel() {
    try {
        const response = await fetch(levelsBackendURL);
        const niveles = await response.json();
        const tabla = document.getElementById('leves-table');
        
        tabla.innerHTML = ""; // Limpiamos la tabla

        niveles.forEach(nivel => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${nivel.id}</td>
                <td>${nivel.numbers || index + 1}</td>
                <td>${nivel.title}</td>
                <td class="is-size-7">${nivel.image_url}</td>
                <td>
                    <a href="admin-edit-nivel.html?id=${nivel.id}" class="button is-info is-small">
                        editar
                    </a>
                </td>
                <td>
                    <button class="button is-danger is-small" onclick="eliminarNivel(${nivel.id})">
                        Borrar
                    </button>
                </td>
            `;
            tabla.appendChild(fila);
        });
    } catch (error) {
        console.error("Error al cargar niveles en el panel:", error);
    }
}

// --- LÓGICA PARA ELIMINAR ---
window.eliminarNivel = async function(id) {
    if (confirm("¿Estás seguro de que quieres eliminar este nivel?")) {
        try {
            const response = await fetch(`${levelsBackendURL}/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                alert("Nivel eliminado correctamente");
                cargarNivelesEnPanel(); // Recargamos la lista
            } else {
                alert("Error al eliminar");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', cargarNivelesEnPanel);