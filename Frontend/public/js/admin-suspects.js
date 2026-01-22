import { suspectsAPI } from './api/suspects.api.js';

let editandoId = null;

async function cargarSospechosos() {
    const tbody = document.getElementById('lista-sospechosos-tbody');
    const sospechosos = await suspectsAPI.getAll();

    tbody.innerHTML = '';
    sospechosos.forEach(s => {
        tbody.innerHTML += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 15px 12px;">${s.id}</td>
                <td style="padding: 15px 12px;"><strong>${s.nombre}</strong></td>
                <td style="padding: 15px 12px; max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${s.motivo}">
                    ${s.motivo}
                </td>
                <td style="padding: 15px 12px; text-align: center;">
                    <div style="height: 12px; width: 12px; background-color: ${s.culpable === 'si' ? '#2ecc71' : '#ff4d4d'}; border-radius: 50%; display: inline-block;"></div>
                </td>
                <td style="padding: 15px 12px; max-width: 150px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${s.evidencia}">
                    ${s.evidencia}
                </td>
                <td style="padding: 15px 12px; color: #666;">${s.fecha || '---'}</td>
                <td style="padding: 15px 12px; text-align: center;">
                    <button onclick="prepararEdicion(${s.id}, '${s.nombre}', '${s.motivo}', '${s.evidencia}', '${s.culpable}')" style="color: #3498db; background: none; border: none; cursor: pointer; font-size: 1rem; margin-right: 10px;"><i class="fas fa-pencil-alt"></i></button>
                    <button onclick="borrarSospechoso(${s.id})" style="color: #e74c3c; background: none; border: none; cursor: pointer; font-size: 1rem;"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    });
}

// Hacer las funciones globales para que los botones onclick las vean
window.prepararEdicion = (id, nombre, motivo, evidencia, culpable) => {
    editandoId = id;
    document.getElementById('modalTitle').innerText = "Editar Sospechoso";
    document.getElementById('susName').value = nombre;
    document.getElementById('susMotivo').value = motivo;
    document.getElementById('susEvidencia').value = evidencia;
    document.getElementById('susCulpable').checked = (culpable === 'si');
    document.getElementById('modalSuspect').style.display = 'flex';
};

window.borrarSospechoso = async (id) => {
    if (confirm("¿Eliminar sospechoso?")) {
        await suspectsAPI.delete(id);
        cargarSospechosos();
    }
};

window.cerrarModal = () => {
    document.getElementById('modalSuspect').style.display = 'none';
};

// Guardar
document.getElementById('formSuspect').onsubmit = async (e) => {
    e.preventDefault();
    const datos = {
        nombre: document.getElementById('susName').value,
        motivo: document.getElementById('susMotivo').value,
        evidencia: document.getElementById('susEvidencia').value,
        culpable: document.getElementById('susCulpable').checked ? "si" : "no"
    };
    
    await suspectsAPI.save(datos, editandoId);
    cerrarModal();
    cargarSospechosos();
};

// Boton agregar
document.querySelector('[style*="background-color: #00cba9"]').onclick = () => {
    editandoId = null;
    document.getElementById('formSuspect').reset();
    document.getElementById('modalTitle').innerText = "Agregar Sospechoso";
    document.getElementById('modalSuspect').style.display = 'flex';
};

document.addEventListener('DOMContentLoaded', cargarSospechosos);