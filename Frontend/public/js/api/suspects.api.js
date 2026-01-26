const suspectsBackendURL = 'http://localhost:3000/suspects';

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ suspects.api.js cargado");
    
    if (document.getElementById('suspects-table')) {
        console.log("📋 Mostrando tabla de sospechosos");
        viewAllSuspects();
    }
    
    if (document.getElementById('form-edit-suspect')) {
        console.log("📝 Inicializando formulario de edición");
        initEditSuspectForm();
    }
});

// ========== VER TODOS LOS SOSPECHOSOS ==========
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
                <td>${suspect.name || ''}</td>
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

async function addSuspect() {
    try {
        console.log('Creando sospechoso....');
        
        const caseId = parseInt(document.getElementById('add-case_id').value);
        const name = document.getElementById('add-name_suspect').value.trim();
        const relation = document.getElementById('add-relation').value.trim();
        const motive = document.getElementById('add-motive').value.trim();
        const evidence = document.getElementById('add-evidence_text').value.trim();
        const isCulprit = document.getElementById('add-is_culprit').value === 'true';
        
        console.log('Datos obtenidos:', { caseId, name, relation, motive, evidence, isCulprit });
        
        if (!caseId || caseId <= 0 || isNaN(caseId) || !name) {
            alert('❌ ERROR: Campos obligatorios vacíos');
            return;
        }

        if (!caseId || caseId <= 0 || isNaN(caseId)) {
            alert('❌ ERROR: El Caso ID debe ser un número positivo (1, 2, 3, ...)');
            document.getElementById('add-case_id').focus();
            return;
        }
        
        if (!name) {
            alert('❌ ERROR: El Nombre del Sospechoso es obligatorio');
            document.getElementById('add-name_suspect').focus();
            return;
        }
        
        if (!relation) {
            alert('❌ ERROR: La Relación con la Víctima es obligatoria');
            document.getElementById('add-relation').focus();
            return;
        }
        
        if (!motive) {
            alert('❌ ERROR: El Motivo es obligatorio');
            document.getElementById('add-motive').focus();
            return;
        }
        
        if (!evidence) {
            alert('❌ ERROR: La Evidencia es obligatoria');
            document.getElementById('add-evidence_text').focus();
            return;
        }
        
        const suspectData = {
            name_suspect: name,
            relation: relation,
            motive: motive,
            evidence_text: evidence,
            is_culprit: isCulprit
        };
        
        console.log('Preparando datos para enviar:', suspectData);
        
        const button = document.getElementById('btn-crear-sospechoso');
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="icon"><i class="fas fa-spinner fa-spin"></i></span><span>Creando...</span>';
        button.disabled = true;
        
        console.log('Llamando a addSuspect...');
        const result = await addSuspect(caseId, suspectData);
        
        console.log('✅ Resultado recibido:', result);
        
        alert(`✅ ¡Éxito!\n\nSospechoso "${name}" creado correctamente.`);
        
        window.location.href = 'edit-level.html';
        
    } catch (error) {
        console.error('❌ ERROR:', error);
        
        const button = document.getElementById('btn-crear-sospechoso');
        if (button) {
            button.innerHTML = '<span class="icon"><i class="fas fa-plus-circle"></i></span><span>Crear Sospechoso</span>';
            button.disabled = false;
        }
        
        let errorMessage = `❌ Error al crear sospechoso:\n\n${error.message}`;
        
        if (error.message.includes('Failed to fetch')) {
            errorMessage = '❌ Error de conexión:\n\nNo se pudo conectar con el servidor.';
        }
        
        alert(errorMessage);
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
    
    const suspectId = localStorage.getItem("suspectEditID");
    
    if (!suspectId) {
        alert("❌ No se encontró el sospechoso a editar");
        window.location.href = "edit-level.html";
        return;
    }

    try {
        console.log("📡 Obteniendo datos del sospechoso ID:", suspectId);
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`);
        
        if (!response.ok) {
            throw new Error(`Error al obtener datos: ${response.status}`);
        }
        
        const suspect = await response.json();
        console.log("📦 Datos recibidos:", suspect);
        
        // LLENAR CAMPOS DEL FORMULARIO
        document.getElementById("edit-case_id").value = suspect.case_id || "";
        document.getElementById("edit-name_suspect").value = suspect.name || "";
        document.getElementById("edit-relation").value = suspect.relation || "";
        document.getElementById("edit-motive").value = suspect.motive || "";
        document.getElementById("edit-evidence_text").value = suspect.evidence_text || "";
        document.getElementById("edit-is_culprit").value = suspect.is_culprit ? "true" : "false";
        
        console.log("✅ Campos del formulario llenados correctamente");
        
        // CONFIGURAR EVENTO SUBMIT
        const formEdit = document.getElementById("form-edit-suspect");
        if (formEdit) {
            console.log("🔗 Configurando evento submit en el formulario");
            formEdit.removeEventListener("submit", handleEditSuspectSubmit);
            formEdit.addEventListener("submit", handleEditSuspectSubmit);
        }

    } catch (error) {
        console.error("❌ Error cargando datos:", error);
        alert("Error al cargar datos del sospechoso");
    }
}

// ========== MANEJAR ACTUALIZACIÓN (FUNCIÓN PRINCIPAL) ==========
async function handleEditSuspectSubmit(e) {
    e.preventDefault();
    console.log("🔄 Iniciando actualización de sospechoso");
    
    // Deshabilitar botón para evitar doble envío
    const submitBtn = document.querySelector('button[form="form-edit-suspect"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="icon"><i class="fas fa-spinner fa-spin"></i></span><span>Guardando...</span>';
    }
    
    const suspectId = localStorage.getItem("suspectEditID");
    
    if (!suspectId) {
        alert("❌ Error: No se encontró el sospechoso a editar");
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="icon"><i class="fas fa-save"></i></span><span>Guardar Cambios</span>';
        }
        return;
    }

    try {
        // OBTENER VALORES DEL FORMULARIO
        const case_id = document.getElementById("edit-case_id").value.trim();
        const name = document.getElementById("edit-name_suspect").value.trim(); // Este campo se llama "name" en el backend
        const relation = document.getElementById("edit-relation").value.trim();
        const motive = document.getElementById("edit-motive").value.trim();
        const evidence_text = document.getElementById("edit-evidence_text").value.trim();
        const is_culprit = document.getElementById("edit-is_culprit").value;
        
        console.log("📝 Datos del formulario:");
        console.log("   case_id:", case_id);
        console.log("   name:", name);
        console.log("   is_culprit:", is_culprit);
        
        // VALIDACIONES BÁSICAS
        if (!case_id) {
            alert("⚠️ El Case ID es obligatorio");
            document.getElementById("edit-case_id").focus();
            throw new Error("Case ID requerido");
        }
        
        if (!name) {
            alert("⚠️ El Nombre del sospechoso es obligatorio");
            document.getElementById("edit-name_suspect").focus();
            throw new Error("Nombre requerido");
        }
        
        // PREPARAR DATOS PARA EL BACKEND
        // IMPORTANTE: El backend espera el campo "name", no "name_suspect"
        const dataUpdate = {
            case_id: parseInt(case_id),
            name: name, // ¡CRÍTICO! El backend espera "name"
            relation: relation || null,
            motive: motive || null,
            evidence_text: evidence_text || null,
            is_culprit: is_culprit === "true"
        };
        
        console.log("📤 Enviando datos al backend:", dataUpdate);
        
        // ENVIAR AL BACKEND
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(dataUpdate)
        });
        
        console.log("📡 Respuesta del servidor - Status:", response.status);
        
        // PROCESAR RESPUESTA
        if (response.ok) {
            const result = await response.json();
            console.log("✅ Éxito del servidor:", result);
            
            alert("✅ Sospechoso actualizado correctamente");
            localStorage.removeItem("suspectEditID");
            
            // Redirigir después de 1 segundo
            setTimeout(() => {
                window.location.href = "edit-level.html";
            }, 1000);
            
        } else {
            // Leer error del servidor
            const errorData = await response.json();
            console.error("❌ Error del servidor:", errorData);
            
            // Mostrar mensaje de error específico
            if (errorData.message) {
                alert(`❌ Error: ${errorData.message}`);
            } else if (errorData.error) {
                alert(`❌ Error: ${errorData.error}`);
            } else {
                alert(`❌ Error ${response.status}: No se pudieron guardar los cambios`);
            }
            
            throw new Error(`Error del servidor: ${JSON.stringify(errorData)}`);
        }
        
    } catch (error) {
        console.error("❌ Error en la actualización:", error);
        
        // Solo mostrar alerta si no es un error de validación (esos ya mostraron alerta)
        if (!error.message.includes("requerido")) {
            alert("❌ Error al guardar los cambios. Verifica la consola para más detalles.");
        }
        
    } finally {
        // Restaurar botón
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="icon"><i class="fas fa-save"></i></span><span>Guardar Cambios</span>';
        }
        console.log("🏁 Proceso de actualización finalizado");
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

// ========== EXPORTAR FUNCIONES PARA USO EN HTML ==========
window.prepareEditSuspect = prepareEditSuspect;
window.prepareDeleteSuspect = prepareDeleteSuspect;