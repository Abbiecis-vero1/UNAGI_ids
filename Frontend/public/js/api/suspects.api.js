import CONFIG from '../config.js';

const suspectsBackendURL = `${CONFIG.API_URL}/suspects`;
const urlParams = new URLSearchParams(window.location.search);
const levelId = urlParams.get('id');

if (levelId) {
    localStorage.setItem("currentCaseID", levelId);
    console.log("Memoria actualizada: Caso ID", levelId);
}


document.addEventListener('DOMContentLoaded', function() {
    
    if (document.getElementById('suspects-table')) {
        viewAllSuspects();
    }
    
    if (document.getElementById('form-edit-suspect')) {
        setTimeout(() => {
            initEditSuspectForm();
        }, 100);
    }
    
    if (document.getElementById('form-add-suspect')) {
        initAddSuspectForm();
    }
});

async function viewAllSuspects() {
    if (!window.location.search.includes('id=') && localStorage.getItem("currentCaseID")) {
    const savedID = localStorage.getItem("currentCaseID");
    window.location.href = `edit-level.html?id=${savedID}#tab-sospechosos`;
}
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const level_id = urlParams.get('id');

        if (!level_id) return;

        const responseCase = await fetch(`${CONFIG.API_URL}/cases?level_id=${levelId}`);
        const cases = await responseCase.json();

        if (cases.length === 0) {
            console.warn("No hay un caso para este nivel");
            return;
        }

        const case_id = cases[0].id

        const response = await fetch(`${suspectsBackendURL}/case/${case_id}`);
        const data = await response.json();
        
        const table = document.getElementById("suspects-table");
        if (!table) return;
        
        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="8" class="has-text-centered has-text-grey py-5">
                        <span class="icon is-large"><i class="fas fa-user-secret fa-2x"></i></span>
                        <br>
                        Aún no hay sospechosos registrados para este nivel.
                    </td>
                </tr>
            `;
            return;
        }

        data.forEach(suspect => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${suspect.id}</td>
                <td>${suspect.name_suspect || ''}</td>
                <td>${suspect.relation || ''}</td>
                <td>${suspect.motive || ''}</td>
                <td>${suspect.evidence_text || ''}</td>
                <td>${suspect.is_culprit ? 'Sí' : 'No'}</td>
                <td>
                    <button class="button is-info is-small" onclick="prepareEditSuspect(${suspect.id})">Editar</button>
                </td>
                <td>
                    <button class="button is-danger is-small" onclick="prepareDeleteSuspect(${suspect.id})">Borrar</button>
                </td>
            `;
            table.appendChild(row);
        });

    } catch (error) {
        console.error("Error:", error);
    }
}

function initAddSuspectForm() {
    const btnCrear = document.getElementById('btn-crear-sospechoso');
    
    if (btnCrear) {
        btnCrear.addEventListener('click', function() {
            handleAddSuspectSubmit();
        });
    } else {
        console.error("No se encontró el botón con ID 'btn-crear-sospechoso'");
    }
}

async function handleAddSuspectSubmit() {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        let level_id = urlParams.get('id') || localStorage.getItem("currentCaseID");

        if (!level_id) {
            alert("Error: No se encontro el ID del nivel");
            return;
        }
        const responseCase = await fetch(`${CONFIG.API_URL}/cases?level_id=${level_id}`);
        const cases = await responseCase.json();

        if (!cases || cases.length === 0) {
            alert("Este nivel no tiene un Caso creado. Crea el caso primero.");
            return;
        }
        const realCaseId = cases[0].id;

        const nameInput = document.getElementById('add-name_suspect');
        const name_suspect = nameInput.value.trim();

        if (!name_suspect) {
            alert("El nombre es obligatorio.");
            nameInput.focus();
            return;
        }

        const newSuspect = {
            case_id: realCaseId,
            name_suspect,
            relation: document.getElementById('add-relation')?.value.trim() || null,
            motive: document.getElementById('add-motive')?.value.trim() || null,
            evidence_text: document.getElementById('add-evidence_text')?.value.trim() || null,
            is_culprit: document.getElementById('add-is_culprit')?.value === "true"
        };
        
        const response = await fetch(suspectsBackendURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newSuspect)
        });

        if (response.ok) {
            alert("Sospechoso creado");
            window.location.href = `edit-level.html?id=${level_id}#tab-sospechosos`;
        } else {
            const errorData = await response.json();
            alert(`Error del Servidor: ${errorData.details}`);
        }
    } catch (error) {
        alert("Error de conexión");
    }
}

function prepareEditSuspect(suspectId) {
    localStorage.setItem("suspectEditID", suspectId);
    window.location.href = "../admin/edit-suspects.html";
}

async function initEditSuspectForm() {
    
    const suspectId = localStorage.getItem("suspectEditID");
    
    if (!suspectId) {
        alert("No se encontró el sospechoso a editar");
        window.location.href = "edit-level.html#tab-sospechosos";
        return;
    }
    
    const form = document.getElementById("form-edit-suspect");
    if (!form) {
        return;
    }
    
    try {
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status} al obtener datos`);
        }
        
        const suspect = await response.json();
        
        if (!suspect) {
            alert("Sospechoso no encontrado");
            window.location.href = "edit-level.html#tab-sospechosos";
            return;
        }
        
        document.getElementById("edit-name_suspect").value = suspect.name_suspect || "";
        document.getElementById("edit-relation").value = suspect.relation || "";
        document.getElementById("edit-motive").value = suspect.motive || "";
        document.getElementById("edit-evidence_text").value = suspect.evidence_text || "";
        document.getElementById("edit-is_culprit").value = suspect.is_culprit ? "true" : "false";
                
        form.addEventListener("submit", async function(e) {
            e.preventDefault();
            await handleEditSuspectSubmit(suspectId);
        });
        
    } catch (error) {
        alert("Error al cargar los datos del sospechoso");
    }
}

async function handleEditSuspectSubmit(suspectId) {
    
    const submitBtn = document.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="icon"><i class="fas fa-spinner fa-spin"></i></span><span>Guardando...</span>';
    }
    
    try {
        const name_suspect = document.getElementById("edit-name_suspect").value.trim();
        const relation = document.getElementById("edit-relation")?.value.trim() || '';
        const motive = document.getElementById("edit-motive")?.value.trim() || '';
        const evidence_text = document.getElementById("edit-evidence_text")?.value.trim() || '';
        const is_culprit = document.getElementById("edit-is_culprit")?.value || 'false';
        
        if (!name_suspect) {
            alert("El Nombre del sospechoso es obligatorio");
            document.getElementById("edit-name_suspect").focus();
            return;
        }
        
        const dataUpdate = {
            name_suspect: name_suspect,
            relation: relation || null,
            motive: motive || null,
            evidence_text: evidence_text || null,
            is_culprit: is_culprit === "true"
        };
                
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(dataUpdate)
        });
        
        console.log("Respuesta - Status:", response.status);
        
        if (response.ok) {
            const result = await response.json();
            const caseId = localStorage.getItem("currentCaseID");
            alert(" Sospechoso actualizado correctamente");
            localStorage.removeItem("suspectEditID");
            
            setTimeout(() => {
                window.location.href = `edit-level.html?id=${caseId}#tab-sospechosos`;
            }, 1000);
            
        } else {
            const errorData = await response.json();
            alert(`Error: ${errorData.message || 'No se pudo actualizar el sospechoso'}`);
        }
        
    } catch (error) {
        alert("Error al actualizar el sospechoso");
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="icon"><i class="fas fa-save"></i></span><span>Guardar Cambios</span>';
        }
    }
}

function prepareDeleteSuspect(suspectId) {
    if (confirm(`¿Estás seguro de eliminar al sospechoso con ID ${suspectId}?`)) {
        deleteSuspect(suspectId);
    }
}

async function deleteSuspect(suspectId) {
    try {
        
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Sospechoso eliminado correctamente');
            viewAllSuspects();
        } else {
            alert('Error al eliminar el sospechoso');
        }
    } catch (error) {
        alert('Error de conexión al eliminar');
    }
}

window.prepareEditSuspect = prepareEditSuspect;
window.prepareDeleteSuspect = prepareDeleteSuspect;
window.handleAddSuspectSubmit = handleAddSuspectSubmit;
window.viewAllSuspects = viewAllSuspects;