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
    
    // INICIALIZAR FORMULARIO DE AGREGAR
    if (document.getElementById('form-add-suspect')) {
        console.log("➕ Inicializando formulario de agregar");
        initAddSuspectForm();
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

// ========== AGREGAR SOSPECHOSO ==========

// Inicializar formulario de agregar
function initAddSuspectForm() {
    console.log("🔧 Configurando formulario de agregar sospechoso");
    
    // Configurar el botón de crear
    const createButton = document.getElementById('btn-crear-sospechoso');
    if (createButton) {
        createButton.addEventListener('click', handleAddSuspectSubmit);
        console.log("✅ Botón 'Crear Sospechoso' configurado");
    }
    
    // También permitir submit del formulario
    const formAdd = document.getElementById('form-add-suspect');
    if (formAdd) {
        formAdd.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddSuspectSubmit();
        });
        console.log("✅ Formulario de agregar configurado");
    }
}

// Manejar la creación de nuevo sospechoso
async function handleAddSuspectSubmit(e) {
    if (e) e.preventDefault();
    
    console.log("🔄 Iniciando creación de nuevo sospechoso");
    
    // Obtener botón y deshabilitarlo
    const button = document.getElementById('btn-crear-sospechoso');
    const originalText = button ? button.innerHTML : '';
    
    if (button) {
        button.disabled = true;
        button.innerHTML = '<span class="icon"><i class="fas fa-spinner fa-spin"></i></span><span>Creando...</span>';
    }
    
    try {
        // OBTENER VALORES DEL FORMULARIO
        const case_id = document.getElementById('add-case_id').value.trim();
        const name = document.getElementById('add-name_suspect').value.trim();
        const relation = document.getElementById('add-relation').value.trim();
        const motive = document.getElementById('add-motive').value.trim();
        const evidence_text = document.getElementById('add-evidence_text').value.trim();
        const is_culprit = document.getElementById('add-is_culprit').value;
        
        console.log("📝 Datos del nuevo sospechoso:");
        console.log("   case_id:", case_id);
        console.log("   name:", name);
        console.log("   relation:", relation);
        console.log("   is_culprit:", is_culprit);
        
        // VALIDACIONES
        if (!case_id) {
            alert("⚠️ El Case ID es obligatorio");
            document.getElementById('add-case_id').focus();
            throw new Error("Case ID requerido");
        }
        
        if (!name) {
            alert("⚠️ El Nombre del sospechoso es obligatorio");
            document.getElementById('add-name_suspect').focus();
            throw new Error("Nombre requerido");
        }
        
        // Convertir case_id a número
        const caseIdNum = parseInt(case_id);
        if (isNaN(caseIdNum) || caseIdNum <= 0) {
            alert("⚠️ El Case ID debe ser un número positivo");
            document.getElementById('add-case_id').focus();
            throw new Error("Case ID inválido");
        }
        
        // PREPARAR DATOS PARA EL BACKEND
        // IMPORTANTE: El backend espera el campo "name", no "name_suspect"
        const newSuspect = {
            case_id: caseIdNum,
            name: name, // ¡CRÍTICO! El backend espera "name"
            relation: relation || null,
            motive: motive || null,
            evidence_text: evidence_text || null,
            is_culprit: is_culprit === "true"
        };
        
        console.log("📤 Enviando nuevo sospechoso al backend:", newSuspect);
        
        // ENVIAR AL BACKEND (método POST)
        const response = await fetch(suspectsBackendURL, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(newSuspect)
        });
        
        console.log("📡 Respuesta del servidor - Status:", response.status);
        
        // PROCESAR RESPUESTA
        if (response.ok) {
            const result = await response.json();
            console.log("✅ Sospechoso creado:", result);
            
            alert("✅ Sospechoso creado correctamente");
            
            // Redirigir a la lista después de 1 segundo
            setTimeout(() => {
                window.location.href = "edit-level.html#tab-sospechosos";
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
                alert(`❌ Error ${response.status}: No se pudo crear el sospechoso`);
            }
            
            throw new Error(`Error del servidor: ${JSON.stringify(errorData)}`);
        }
        
    } catch (error) {
        console.error("❌ Error creando sospechoso:", error);
        
        // Solo mostrar alerta si no es un error de validación (esos ya mostraron alerta)
        if (!error.message.includes("requerido") && !error.message.includes("inválido")) {
            alert("❌ Error al crear el sospechoso. Verifica la consola para más detalles.");
        }
        
    } finally {
        // Restaurar botón
        if (button) {
            button.disabled = false;
            button.innerHTML = originalText;
        }
        console.log("🏁 Proceso de creación finalizado");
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
        window.location.href = "edit-level.html#tab-sospechosos";
        return;
    }

    try {
        console.log("📡 Obteniendo datos del sospechoso ID:", suspectId);
        const response = await fetch(`${suspectsBackendURL}/${suspectId}`);
        
        if (!response.ok) {
            throw new Error(`Error al obtener datos: ${response.status}`);
        }
        
        const suspect = await response.json();
        console.log("📦 Datos recibidos del sospechoso:", suspect);
        
        // ========== CARGAR CASOS EN EL SELECT ==========
        const caseSelect = document.getElementById("edit-case_id");
        if (caseSelect && caseSelect.tagName === 'SELECT') {
            console.log("🔍 Cargando casos en el select...");
            await populateCasesSelect(caseSelect, suspect.case_id);
        }
        
        // LLENAR EL RESTO DE CAMPOS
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

// ========== MANEJAR ACTUALIZACIÓN ==========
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
        const name = document.getElementById("edit-name_suspect").value.trim();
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
        const dataUpdate = {
            case_id: parseInt(case_id),
            name: name,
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
                window.location.href = "edit-level.html#tab-sospechosos";
            }, 1000);
            
        } else {
            // Leer error del servidor
            const errorData = await response.json();
            console.error("❌ Error del servidor:", errorData);
            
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

// ========== CARGAR CASOS DISPONIBLES ==========
async function loadAvailableCases() {
    try {
        console.log("📡 Obteniendo lista de casos disponibles...");
        const response = await fetch(casesBackendURL);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const cases = await response.json();
        console.log(`📊 ${cases.length} casos obtenidos`);
        return cases;
        
    } catch (error) {
        console.error("❌ Error cargando casos:", error);
        // Si falla, devolver un array vacío o con un caso por defecto
        return [{ id: 1, name: "Caso 1" }];
    }
}

// ========== LLENAR SELECT CON CASOS ==========
async function populateCasesSelect(selectElement, selectedCaseId = null) {
    try {
        // Obtener casos disponibles
        const cases = await loadAvailableCases();
        
        // Limpiar select
        selectElement.innerHTML = '';
        
        // Agregar opción por defecto
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'Selecciona un caso...';
        defaultOption.disabled = true;
        defaultOption.selected = !selectedCaseId;
        selectElement.appendChild(defaultOption);
        
        // Agregar cada caso como opción
        cases.forEach(caso => {
            const option = document.createElement('option');
            option.value = caso.id;
            option.textContent = `${caso.id}`;
            
            // Seleccionar si coincide con el caso actual
            if (selectedCaseId && caso.id == selectedCaseId) {
                option.selected = true;
            }
            
            selectElement.appendChild(option);
        });
        
        console.log(`✅ Select de casos cargado con ${cases.length} opciones`);
        
        // Si hay un caso seleccionado pero no está en la lista, agregarlo
        if (selectedCaseId && !cases.some(c => c.id == selectedCaseId)) {
            const extraOption = document.createElement('option');
            extraOption.value = selectedCaseId;
            extraOption.textContent = `Caso ${selectedCaseId} (no disponible)`;
            extraOption.selected = true;
            extraOption.disabled = true;
            selectElement.appendChild(extraOption);
            
            console.warn(`⚠️ El caso ${selectedCaseId} no está disponible en la lista`);
        }
        
    } catch (error) {
        console.error("❌ Error poblando select de casos:", error);
        
        // En caso de error, poner opción por defecto
        selectElement.innerHTML = '';
        const errorOption = document.createElement('option');
        errorOption.value = '';
        errorOption.textContent = 'Error cargando casos';
        errorOption.disabled = true;
        selectElement.appendChild(errorOption);
    }
}

async function initAddSuspectForm() {
    console.log("🔧 Configurando formulario de agregar sospechoso");
    
    // ========== CARGAR CASOS EN EL SELECT ==========
    const caseSelect = document.getElementById('add-case_id');
    if (caseSelect && caseSelect.tagName === 'SELECT') {
        console.log("🔍 Cargando casos en el select de agregar...");
        await populateCasesSelect(caseSelect);
    }
    
    // Configurar el botón de crear
    const createButton = document.getElementById('btn-crear-sospechoso');
    if (createButton) {
        createButton.addEventListener('click', handleAddSuspectSubmit);
        console.log("✅ Botón 'Crear Sospechoso' configurado");
    }
    
    // También permitir submit del formulario
    const formAdd = document.getElementById('form-add-suspect');
    if (formAdd) {
        formAdd.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddSuspectSubmit();
        });
        console.log("✅ Formulario de agregar configurado");
    }
}


// ========== EXPORTAR FUNCIONES ==========
window.prepareEditSuspect = prepareEditSuspect;
window.prepareDeleteSuspect = prepareDeleteSuspect;
window.handleAddSuspectSubmit = handleAddSuspectSubmit;