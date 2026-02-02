const suspectsBackendURL = 'http://localhost:3000/suspects';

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
    try {
        const response = await fetch(suspectsBackendURL);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        const table = document.getElementById("suspects-table");
        if (!table) {
            return;
        }
        
        table.innerHTML = "";

        data.forEach(suspect => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${suspect.id}</td>
                <td>${suspect.name_suspect || ''}</td>
                <td>${suspect.relation || ''}</td>
                <td>${suspect.motive || ''}</td>
                <td>${suspect.evidence_text || ''}</td>
                <td>${suspect.case_id || ''}</td>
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
        alert("Error al cargar la lista de sospechosos");
    }
}

function initAddSuspectForm() {
    
    const formAdd = document.getElementById('form-add-suspect');
    if (formAdd) {
        formAdd.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddSuspectSubmit();
        });
    } else {
    }
}

async function handleAddSuspectSubmit() {
    
    try {
        const name_suspect = document.getElementById('add-name_suspect').value.trim();
        const relation = document.getElementById('add-relation')?.value.trim() || '';
        const motive = document.getElementById('add-motive')?.value.trim() || '';
        const evidence_text = document.getElementById('add-evidence_text')?.value.trim() || '';
        const is_culprit = document.getElementById('add-is_culprit')?.value || 'false';
                
        if (!name_suspect) {
            alert("⚠️ El Nombre del sospechoso es obligatorio");
            document.getElementById('add-name_suspect').focus();
            return;
        }
        
        const newSuspect = {
            name_suspect: name_suspect,
            relation: relation || null,
            motive: motive || null,
            evidence_text: evidence_text || null,
            is_culprit: is_culprit === "true"
        };
                
        const response = await fetch(suspectsBackendURL, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(newSuspect)
        });
        
        
        if (response.ok) {
            const result = await response.json();
            console.log("✅ Sospechoso creado:", result);
            
            alert("✅ Sospechoso creado correctamente");
            
            setTimeout(() => {
                window.location.href = "edit-level.html#tab-sospechosos";
            }, 1000);
            
        } else {
            const errorData = await response.json();
            console.error("❌ Error del servidor:", errorData);
            alert(`❌ Error: ${errorData.message || 'No se pudo crear el sospechoso'}`);
        }
        
    } catch (error) {
        console.error("❌ Error creando sospechoso:", error);
        alert("❌ Error al crear el sospechoso");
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
        console.error("❌ No se encontró el formulario con ID 'form-edit-suspect'");
        return;
    }
    
    try {
        console.log(`🌐 Obteniendo datos del sospechoso ${suspectId}...`);
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`);
        
        if (!response.ok) {
            throw new Error(`Error ${response.status} al obtener datos`);
        }
        
        const suspect = await response.json();
        console.log("📦 Datos recibidos:", suspect);
        
        if (!suspect) {
            alert("❌ Sospechoso no encontrado");
            window.location.href = "edit-level.html#tab-sospechosos";
            return;
        }
        
        document.getElementById("edit-name_suspect").value = suspect.name_suspect || "";
        document.getElementById("edit-relation").value = suspect.relation || "";
        document.getElementById("edit-motive").value = suspect.motive || "";
        document.getElementById("edit-evidence_text").value = suspect.evidence_text || "";
        document.getElementById("edit-is_culprit").value = suspect.is_culprit ? "true" : "false";
        
        console.log("✅ Formulario llenado con datos del sospechoso");
        
        form.addEventListener("submit", async function(e) {
            e.preventDefault();
            await handleEditSuspectSubmit(suspectId);
        });
        
        console.log("✅ Formulario de edición configurado correctamente");
        
    } catch (error) {
        console.error("❌ Error cargando datos del sospechoso:", error);
        alert("Error al cargar los datos del sospechoso");
    }
}

async function handleEditSuspectSubmit(suspectId) {
    console.log("🔄 Actualizando sospechoso ID:", suspectId);
    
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
        
        console.log("📝 Datos a actualizar:");
        console.log("   name_suspect:", name_suspect);
        
        if (!name_suspect) {
            alert("⚠️ El Nombre del sospechoso es obligatorio");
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
        
        console.log("📡 Respuesta - Status:", response.status);
        
        if (response.ok) {
            const result = await response.json();
            console.log("✅ Sospechoso actualizado:", result);
            
            alert("✅ Sospechoso actualizado correctamente");
            localStorage.removeItem("suspectEditID");
            
            setTimeout(() => {
                window.location.href = "edit-level.html#tab-sospechosos";
            }, 1000);
            
        } else {
            const errorData = await response.json();
            console.error("❌ Error del servidor:", errorData);
            alert(`❌ Error: ${errorData.message || 'No se pudo actualizar el sospechoso'}`);
        }
        
    } catch (error) {
        console.error("❌ Error actualizando sospechoso:", error);
        alert("❌ Error al actualizar el sospechoso");
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="icon"><i class="fas fa-save"></i></span><span>Guardar Cambios</span>';
        }
    }
}

function prepareDeleteSuspect(suspectId) {
    if (confirm(`⚠️ ¿Estás seguro de eliminar al sospechoso con ID ${suspectId}?`)) {
        deleteSuspect(suspectId);
    }
}

async function deleteSuspect(suspectId) {
    try {
        
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            console.log("✅ Sospechoso eliminado");
            alert('✅ Sospechoso eliminado correctamente');
            viewAllSuspects();
        } else {
            console.error("❌ Error al eliminar");
            alert('❌ Error al eliminar el sospechoso');
        }
    } catch (error) {
        console.error('❌ Error eliminando sospechoso:', error);
        alert('❌ Error de conexión al eliminar');
    }
}

// funciones para html
window.prepareEditSuspect = prepareEditSuspect;
window.prepareDeleteSuspect = prepareDeleteSuspect;
window.handleAddSuspectSubmit = handleAddSuspectSubmit;