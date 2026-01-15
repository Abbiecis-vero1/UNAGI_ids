// 1. Funciones de Visibilidad
function abrirFormularioNuevo() {
    document.getElementById('titulo-form').innerText = "Nuevo Sospechoso";
    limpiarFormulario();
    document.getElementById('contenedor-formulario-sospechoso').style.display = 'block';
    document.getElementById('edit-nombre').focus();
}

function prepararEdicion(nombre, rol, bio, esCulpable) {
    document.getElementById('titulo-form').innerText = "Editando: " + nombre;
    document.getElementById('edit-nombre').value = nombre;
    document.getElementById('edit-rol').value = rol;
    document.getElementById('edit-bio').value = bio;
    document.getElementById('edit-es-culpable').checked = (esCulpable === 'si');
    
    document.getElementById('contenedor-formulario-sospechoso').style.display = 'block';
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function cerrarFormulario() {
    document.getElementById('contenedor-formulario-sospechoso').style.display = 'none';
    limpiarFormulario();
}

function limpiarFormulario() {
    document.getElementById('edit-nombre').value = "";
    document.getElementById('edit-rol').value = "";
    document.getElementById('edit-bio').value = "";
    document.getElementById('edit-es-culpable').checked = false;
}
async function cargarSospechosos() {
    const tbody = document.getElementById('lista-sospechosos-tbody');
    
    // Datos de ejemplo con textos largos para probar la estética
    const datosEjemplo = [
        { 
            nombre: "Arturo Blackwood", 
            rol: "Socio Mayoritario y Heredero", 
            bio: "Se encontraba en el club de campo jugando al bridge con tres testigos que confirman su ubicación exacta hasta la medianoche.", 
            culpable: "no" 
        },
        { 
            nombre: "Elena White", 
            rol: "Gobernanta de la Mansión", 
            bio: "Afirma que estaba limpiando la platería en el comedor secundario, aunque nadie la vio durante el intervalo del crimen.", 
            culpable: "si" 
        }
    ];

    tbody.innerHTML = '';
    datosEjemplo.forEach(s => {
        tbody.innerHTML += `
            <tr>
                <td class="is-vcentered has-text-weight-bold">${s.nombre}</td>
                <td class="is-vcentered">${s.rol}</td>
                <td class="is-vcentered">
                    <div class="text-truncate" title="${s.bio}">${s.bio}</div>
                </td>
                <td class="is-vcentered has-text-centered">
                    <span class="tag ${s.culpable === 'si' ? 'is-danger' : 'is-success'} is-light">
                        ${s.culpable === 'si' ? 'Culpable' : 'Inocente'}
                    </span>
                </td>
                <td class="has-text-right is-vcentered">
                    <button class="button is-small is-info is-outlined" 
                        onclick="prepararEdicion('${s.nombre}', '${s.rol}', '${s.bio}', '${s.culpable}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>`;
    });
}

// Llamar a la carga al iniciar
document.addEventListener('DOMContentLoaded', cargarSospechosos);