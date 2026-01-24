const suspectsBackendURL = 'http://localhost:3000/suspects';

// Ver todos
async function viewAllSuspects() {
    try {
        const response = await fetch(`${suspectsBackendURL}/case/1`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        const table = document.getElementById("suspects-table");
        
        if (!table) return;
        
        table.innerHTML = "";

        data.forEach(suspect => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${suspect.id}</td>
                <td>${suspect.case_id}</td>
                <td>${suspect.name_suspect}</td>
                <td>${suspect.relation || ''}</td>
                <td>${suspect.motive || ''}</td>
                <td>${suspect.evidence_text || ''}</td>
                <td>${suspect.is_culprit ? 'Sí' : 'No'}</td>
                
                <td>
                    <button class="button is-info is-small" onclick="prepareEditSuspect(${suspect.id})">
                        Editar
                    </button>
                </td>

                <td>
                    <button class="button is-danger is-small" onclick="prepareDeleteSuspect(${suspect.id})">
                        Borrar
                    </button>
                </td>
            `;
            table.appendChild(row);
        });

    } catch (error) {
        console.error("Error cargando sospechosos:", error);
        alert("Error al cargar la lista de sospechosos");
    }
}

// Prepara edicion
function prepareEditSuspect(suspectId) {
    localStorage.setItem("suspectEditID", suspectId);
    window.location.href = "../admin/admin-edit-suspects.html"; // Ajusta esta ruta según tu estructura
}

// edicion
async function initEditSuspectForm() {
    const suspectId = localStorage.getItem("suspectEditID");
    
    if (!suspectId) {
        alert("No se encontró el sospechoso a editar");
        window.location.href = "edit-level.html";
        return;
    }

    try {
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`);
        if (!response.ok) throw new Error("Error al obtener datos");
        
        const suspect = await response.json();
        
        document.getElementById("edit-case_id").value = suspect.case_id || "";
        document.getElementById("edit-name_suspect").value = suspect.name_suspect || "";
        document.getElementById("edit-relation").value = suspect.relation || "";
        document.getElementById("edit-motive").value = suspect.motive || "";
        document.getElementById("edit-evidence_text").value = suspect.evidence_text || "";
        document.getElementById("edit-is_culprit").checked = suspect.is_culprit || false;
        
        const formEdit = document.getElementById("form-edit-suspect");
        if (formEdit) {
            formEdit.addEventListener("submit", handleEditSuspectSubmit);
        }

    } catch (error) {
        console.error("Error cargando datos:", error);
        alert("Error al cargar datos del sospechoso");
    }
}

// manejar actualizacion
async function handleEditSuspectSubmit(e) {
    e.preventDefault();
    
    const suspectId = localStorage.getItem("suspectEditID");
    
    if (!suspectId) {
        alert("Error: ID de sospechoso no encontrado");
        return;
    }

    try {
        const dataUpdate = {
            case_id: parseInt(document.getElementById("edit-case_id").value),
            name_suspect: document.getElementById("edit-name_suspect").value,
            relation: document.getElementById("edit-relation").value,
            motive: document.getElementById("edit-motive").value,
            evidence_text: document.getElementById("edit-evidence_text").value,
            is_culprit: document.getElementById("edit-is_culprit").checked
        };

        const response = await fetch(`${suspectsBackendURL}/${suspectId}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(dataUpdate)
        });

        if (response.ok) {
            alert("✅ Sospechoso actualizado correctamente");
            localStorage.removeItem("suspectEditID");
            window.location.href = "edit-level.html"; // Ajusta esta ruta
        } else {
            alert("❌ Error al actualizar el sospechoso");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error de conexión con el servidor");
    }
}

// preparar delete
function prepareDeleteSuspect(suspectId) {
    if (confirm('⚠️ ¿Estás seguro de eliminar este sospechoso?')) {
        deleteSuspect(suspectId);
    }
}

// delete
async function deleteSuspect(suspectId) {
    try {
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('✅ Sospechoso eliminado');
            viewAllSuspects();
        } else {
            alert('❌ Error al eliminar sospechoso');
        }
    } catch (error) {
        console.error('Error eliminando:', error);
        alert('Error de conexión al eliminar');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('suspects-table')) {
        viewAllSuspects();
    }
    
    if (document.getElementById('form-edit-suspect')) {
        initEditSuspectForm();
    }
});