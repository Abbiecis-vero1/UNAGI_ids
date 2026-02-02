const suspectsBackendURL = 'http://localhost:3000/suspects';

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log("✅ suspects.api.js cargado");
    
    // Verificar si estamos en la página de lista
    if (document.getElementById('suspects-table')) {
        console.log("📋 Mostrando tabla de sospechosos");
        viewAllSuspects();
    }
    
    // Verificar si estamos en la página de edición
    if (document.getElementById('form-edit-suspect')) {
        console.log("📝 Página de edición detectada");
        // Pequeño delay para asegurar que el DOM esté listo
        setTimeout(() => {
            initEditSuspectForm();
        }, 100);
    }
    
    // Verificar si estamos en la página de agregar
    if (document.getElementById('form-add-suspect')) {
        console.log("➕ Página de agregar detectada");
        initAddSuspectForm();
    }
});

// ========== VER TODOS LOS SOSPECHOSOS ==========
async function viewAllSuspects() {
    try {
        console.log("🌐 Obteniendo todos los sospechosos...");
        const response = await fetch(suspectsBackendURL);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`📊 ${data.length} sospechosos obtenidos`);
        
        const table = document.getElementById("suspects-table");
        if (!table) {
            console.error("❌ No se encontró la tabla con ID 'suspects-table'");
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

        console.log("✅ Tabla de sospechosos actualizada");

    } catch (error) {
        console.error("❌ Error cargando sospechosos:", error);
        alert("Error al cargar la lista de sospechosos");
    }
}

// ========== AGREGAR SOSPECHOSO ==========
function initAddSuspectForm() {
    console.log("🔧 Inicializando formulario de agregar");
    
    const formAdd = document.getElementById('form-add-suspect');
    if (formAdd) {
        formAdd.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddSuspectSubmit();
        });
        console.log("✅ Formulario de agregar configurado");
    } else {
        console.error("❌ No se encontró el formulario de agregar");
    }
}

// ========== MANEJAR CREACIÓN ==========
async function handleAddSuspectSubmit() {
    console.log("🔄 Iniciando creación de nuevo sospechoso");
    
    try {
        const name_suspect = document.getElementById('add-name_suspect').value.trim();
        const relation = document.getElementById('add-relation')?.value.trim() || '';
        const motive = document.getElementById('add-motive')?.value.trim() || '';
        const evidence_text = document.getElementById('add-evidence_text')?.value.trim() || '';
        const is_culprit = document.getElementById('add-is_culprit')?.value || 'false';
        
        console.log("📝 Datos del nuevo sospechoso:");
        console.log("   name_suspect:", name_suspect);
        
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
        
        console.log("📤 Enviando al backend...");
        
        const response = await fetch(suspectsBackendURL, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(newSuspect)
        });
        
        console.log("📡 Respuesta del servidor - Status:", response.status);
        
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

// ========== PREPARAR EDICIÓN ==========
function prepareEditSuspect(suspectId) {
    console.log("📝 Editando sospechoso ID:", suspectId);
    localStorage.setItem("suspectEditID", suspectId);
    window.location.href = "../admin/edit-suspects.html";
}

// ========== INICIAR FORMULARIO EDICIÓN ==========
async function initEditSuspectForm() {
    console.log("🔧 Inicializando formulario de edición");
    
    // Obtener el ID del localStorage
    const suspectId = localStorage.getItem("suspectEditID");
    console.log("🔍 ID del sospechoso a editar:", suspectId);
    
    if (!suspectId) {
        console.error("❌ No se encontró suspectEditID en localStorage");
        alert("No se encontró el sospechoso a editar");
        window.location.href = "edit-level.html#tab-sospechosos";
        return;
    }
    
    // Verificar que el formulario existe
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
        
        // Llenar los campos del formulario
        document.getElementById("edit-name_suspect").value = suspect.name_suspect || "";
        document.getElementById("edit-relation").value = suspect.relation || "";
        document.getElementById("edit-motive").value = suspect.motive || "";
        document.getElementById("edit-evidence_text").value = suspect.evidence_text || "";
        document.getElementById("edit-is_culprit").value = suspect.is_culprit ? "true" : "false";
        
        console.log("✅ Formulario llenado con datos del sospechoso");
        
        // Configurar el evento submit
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

// ========== MANEJAR ACTUALIZACIÓN ==========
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
        
        console.log("📤 Enviando actualización...");
        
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

// ========== ELIMINAR SOSPECHOSO ==========
function prepareDeleteSuspect(suspectId) {
    if (confirm(`⚠️ ¿Estás seguro de eliminar al sospechoso con ID ${suspectId}?`)) {
        deleteSuspect(suspectId);
    }
}

async function deleteSuspect(suspectId) {
    try {
        console.log("🗑️ Eliminando sospechoso ID:", suspectId);
        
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

// ========== EXPORTAR FUNCIONES PARA HTML ==========
window.prepareEditSuspect = prepareEditSuspect;
window.prepareDeleteSuspect = prepareDeleteSuspect;
window.handleAddSuspectSubmit = handleAddSuspectSubmit;