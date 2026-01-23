const burger = document.getElementById('nav-burger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

// Lógica del menú (agregamos chequeo para evitar errores si no existen)
function toggleMenu() {
    if (burger && sidebar && overlay) {
        burger.classList.toggle('is-active');
        sidebar.classList.toggle('is-active');
        overlay.classList.toggle('is-active');
    }
}

if (burger) burger.addEventListener('click', toggleMenu);
if (overlay) overlay.addEventListener('click', toggleMenu);

// --- LÓGICA PARA CARGAR NIVELES ---
// Usamos var para evitar el error de "already declared"
var levelsBackendURL = 'http://localhost:3000/api/levels';

async function cargarNivelesEnPanel() {
    try {
        const response = await fetch(levelsBackendURL);
        const niveles = await response.json();
        const tabla = document.getElementById('levels-table');
        
        if (!tabla) return; // Si no hay tabla en esta página, no hacemos nada

        tabla.innerHTML = ""; 

        // IMPORTANTE: Agregamos (nivel, index) para que 'index' funcione
        niveles.forEach((nivel, index) => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${nivel.id}</td>
                <td>${nivel.numbers || (index + 1)}</td>
                <td>${nivel.title}</td>
                <td class="is-size-7">${nivel.image_url || 'Sin imagen'}</td>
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
                cargarNivelesEnPanel(); 
            } else {
                alert("Error al eliminar");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }
}

document.addEventListener('DOMContentLoaded', cargarNivelesEnPanel);