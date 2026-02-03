<<<<<<< Updated upstream
// /js/game.js - Versión simple sin clases
const API_BASE_URL = 'http://localhost:3000';

// Variables globales
=======
(() => {
const API_BASE_URL = 'http://localhost:3000';

>>>>>>> Stashed changes
let currentLevel = 1;
let currentCaseId = null;
let selectedSuspectId = null;

<<<<<<< Updated upstream
// ========== FUNCIONES PRINCIPALES ==========

// Función principal que se ejecuta al cargar la página
=======
let correctAnswer = null; 
let currentInterrogation = null;

>>>>>>> Stashed changes
async function initGame() {
    // 1. Obtener nivel de la URL
    currentLevel = getLevelFromURL();
    console.log('🎮 Iniciando nivel:', currentLevel);
    
<<<<<<< Updated upstream
    // 2. Cargar datos del caso
=======
>>>>>>> Stashed changes
    await loadCaseData();
    
    // 3. Configurar eventos
    setupEvents();
    
    // 4. Actualizar título
    updateTitle();
}

// Cargar datos del caso
async function loadCaseData() {
    try {
        // Obtener caso del nivel
        const caseData = await getCaseByLevel(currentLevel);
        
        if (!caseData) {
            showMessage('game-suspects-container', '⚠️ Caso no configurado', 'Este nivel no tiene caso asignado.', 'warning');
            return;
        }
        
        currentCaseId = caseData.id;
        
        // Actualizar información en la página
        updateCaseInfo(caseData);
        
        // Cargar sospechosos
        await loadSuspects();
        await loadInterrogations();

        
    } catch (error) {
        console.error('❌ Error cargando caso:', error);
        showMessage('game-suspects-container', '❌ Error', 'No se pudo cargar el caso.', 'danger');
    }
}

// Cargar sospechosos del caso
async function loadSuspects() {
    if (!currentCaseId) return;
    
    try {
        const suspects = await getSuspectsByCase(currentCaseId);
        
        if (suspects.length === 0) {
            showMessage('game-suspects-container', '🕵️ No hay sospechosos', 'Este caso no tiene sospechosos configurados.', 'warning');
            return;
        }
        
        // Mostrar sospechosos en ambas secciones
        showSuspects(suspects, 'game-suspects-container', false);
        showSuspects(suspects, 'final-suspects-container', true);
        
    } catch (error) {
        console.error('❌ Error cargando sospechosos:', error);
        showMessage('game-suspects-container', '❌ Error', 'No se pudieron cargar los sospechosos.', 'danger');
    }
}

<<<<<<< Updated upstream
// ========== FUNCIONES DE API ==========

// Obtener caso por nivel
=======
async function loadInterrogations() {
    if (!currentCaseId) return;

    try {
        const interrogations = await getInterrogationsByCase(currentCaseId);

        if (interrogations.length === 0) {
            console.warn('No hay interrogatorios para este caso');
            return;
        }

        currentInterrogation = interrogations[0];
        correctAnswer = currentInterrogation.answer;

        renderInterrogation(currentInterrogation);

    } catch (error) {
        console.error('❌ Error cargando interrogatorios:', error);
    }
}

>>>>>>> Stashed changes
async function getCaseByLevel(levelId) {
    try {
        const response = await fetch(`${API_BASE_URL}/cases/level/${levelId}`);
        
        if (response.status === 404) {
            return null; // No hay caso para este nivel
        }
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        return await response.json();
        
    } catch (error) {
        console.error('Error en getCaseByLevel:', error);
        return null;
    }
}

// Obtener sospechosos por caso
async function getSuspectsByCase(caseId) {
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/case/${caseId}`);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        return await response.json();
        
    } catch (error) {
        console.error('Error en getSuspectsByCase:', error);
        return [];
    }
}

// Obtener un sospechoso específico
async function getSuspectById(suspectId) {
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/${suspectId}`);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        return await response.json();
        
    } catch (error) {
        console.error('Error en getSuspectById:', error);
        return null;
    }
}

<<<<<<< Updated upstream
=======
async function getInterrogationsByCase(caseId) {
    try {
        const response = await fetch(`${API_BASE_URL}/interrogation/case/${caseId}`);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error en getInterrogationsByCase:', error);
        return [];
    }
}

>>>>>>> Stashed changes
// ========== FUNCIONES DE UI ==========

// Mostrar sospechosos en un contenedor
function showSuspects(suspects, containerId, isFinalSection = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    let html = '';
    
    suspects.forEach(suspect => {
        if (isFinalSection) {
            // Para la sección final (selección de culpable)
            html += `
                <div class="column">
                    <div class="tarjeta p-4 suspect-final-card" 
                         data-suspect-id="${suspect.id}"
                         style="background-color: var(--third-color); cursor: pointer;"
                         onclick="selectSuspect(${suspect.id})">
                        <h3 class="title is-5 has-text-white has-text-centered mb-3">
                            ${suspect.name || 'Sospechoso'}
                        </h3>
                        <p><strong>Relación:</strong> ${suspect.relation || 'No especificada'}</p>
                        <p><strong>Motivo:</strong> ${suspect.motive || 'No especificado'}</p>
                        <p><strong>Evidencia:</strong> ${suspect.evidence_text || 'No hay evidencia'}</p>
                    </div>
                </div>
            `;
        } else {
            // Para la sección normal de información
            html += `
                <div class="column">
                    <div class="tarjeta p-4">
                        <p class="has-text-weight-bold mb-2">${suspect.name_suspect || 'Sin nombre'}</p>
                        <p><strong>Relación:</strong> ${suspect.relation || 'No especificada'}</p>
                        <p><strong>Motivo:</strong> ${suspect.motive || 'No especificado'}</p>
                        <p><strong>Evidencia:</strong> ${suspect.evidence_text || 'No hay evidencia'}</p>
                    </div>
                </div>
            `;
        }
    });
    
    container.innerHTML = html;
}

// Actualizar información del caso en la página
function updateCaseInfo(caseData) {
    // Mapeo de campos
    const fields = [
        { id: 'case-victim', value: caseData.victim },
        { id: 'case-scene', value: caseData.scene },
        { id: 'case-cause', value: caseData.cause_of_death },
        { id: 'case-peculiar', value: caseData.peculiar_element },
        { id: 'case-time-from', value: caseData.time_of_death_from },
        { id: 'case-time-to', value: caseData.time_of_death_to },
        { id: 'case-puzzle-code', value: caseData.puzzle_code }
    ];
    
    fields.forEach(field => {
        const element = document.getElementById(field.id);
        if (element) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT') {
                element.value = field.value || '';
            } else {
                element.textContent = field.value || '';
            }
        }
    });
}

// Seleccionar sospechoso (para la sección final)
function selectSuspect(suspectId) {
    // Quitar selección anterior
    document.querySelectorAll('.suspect-final-card').forEach(card => {
        card.style.border = 'none';
        card.style.boxShadow = 'none';
    });
    
    // Marcar como seleccionado
    const selectedCard = document.querySelector(`.suspect-final-card[data-suspect-id="${suspectId}"]`);
    if (selectedCard) {
        selectedCard.style.border = '3px solid #9c76a2';
        selectedCard.style.boxShadow = '0 0 15px rgba(156, 118, 162, 0.5)';
    }
    
    // Guardar selección
    selectedSuspectId = suspectId;
    
    // Activar botón de verificar
    enableVerifyButton();
}

// Activar botón de verificar
function enableVerifyButton() {
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.disabled = false;
        verifyBtn.classList.remove('is-light');
        verifyBtn.classList.add('is-primary');
    }
}

<<<<<<< Updated upstream
=======
// Renderizar interrogatorio (declaración + opciones)
function renderInterrogation(interrogation) {
    // Declaración
    const statementEl = document.querySelector(
        '.cont-juego h4'
    );

    if (statementEl) {
        statementEl.textContent =
            `Declaración de ${interrogation.suspect}: "${interrogation.statement}"`;
    }

    // Opciones
    const buttonsContainer = document.querySelector(
        '.cont-juego .buttons'
    );

    if (!buttonsContainer) return;

    buttonsContainer.innerHTML = '';

    interrogation.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'button has-text-white mb-3 option p-3';
        btn.textContent = option;

        btn.addEventListener('click', () =>
            handleInterrogationAnswer(option)
        );

        buttonsContainer.appendChild(btn);
    });
}

>>>>>>> Stashed changes
// Verificar si el sospechoso seleccionado es culpable
async function verifyCulprit() {
    if (!selectedSuspectId) {
        alert('⚠️ Por favor, selecciona un sospechoso primero');
        return;
    }
    
    try {
        const suspect = await getSuspectById(selectedSuspectId);
        
        if (!suspect) {
            alert('❌ No se pudo verificar el sospechoso');
            return;
        }
        
        if (suspect.is_culprit) {
            alert(`✅ ¡Correcto! ${suspect.name} es el culpable.\n\n🎉 ¡Caso resuelto!`);
            // Aquí puedes avanzar de nivel o mostrar resultados
        } else {
            alert(`❌ Incorrecto. ${suspect.name} no es el culpable.\n\n🔍 Sigue investigando...`);
        }
        
    } catch (error) {
        console.error('Error verificando:', error);
        alert('❌ Error al verificar. Intenta de nuevo.');
    }
}

// ========== FUNCIONES UTILITARIAS ==========

// Obtener nivel de la URL
function getLevelFromURL() {
    const params = new URLSearchParams(window.location.search);
    const level = params.get('level');
    return level ? parseInt(level) : 1;
}

// Actualizar título de la página
function updateTitle() {
    const titleElement = document.querySelector('h1.title');
    if (titleElement) {
        const currentText = titleElement.textContent;
        if (!currentText.includes('Nivel')) {
            titleElement.textContent = `Nivel ${currentLevel}: ${currentText}`;
        }
    }
}

// Mostrar mensaje en un contenedor
function showMessage(containerId, title, message, type = 'info') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const colorClass = {
        'warning': 'is-warning',
        'danger': 'is-danger', 
        'info': 'is-info',
        'success': 'is-success'
    }[type] || 'is-info';
    
    container.innerHTML = `
        <div class="column is-12">
            <div class="notification ${colorClass}">
                <p class="has-text-centered">
                    <strong>${title}</strong><br>
                    ${message}
                </p>
            </div>
        </div>
    `;
}

// Configurar eventos
function setupEvents() {
    // Botón de verificar culpable
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', verifyCulprit);
    }
    
    // Botones del keypad (si los tienes)
    const codeButtons = document.querySelectorAll('.boton-code');
    codeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            handleCodeInput(this.textContent);
        });
    });
    
    // Botón de limpiar código (si lo tienes)
    const clearBtn = document.querySelector('button.is-light');
    if (clearBtn && clearBtn.textContent.includes('C')) {
        clearBtn.addEventListener('click', clearCodeInput);
    }
    
    // Botón de enviar código (si lo tienes)
    const submitBtn = document.querySelector('button.is-primary');
    if (submitBtn && (submitBtn.textContent.includes('↵') || submitBtn.textContent.includes('Enter'))) {
        submitBtn.addEventListener('click', submitCode);
    }
}

// ========== FUNCIONES PARA EL KEYPAD (si lo usas) ==========

let currentCode = '';

function handleCodeInput(number) {
    currentCode += number;
    updateCodeDisplay();
}

function clearCodeInput() {
    currentCode = '';
    updateCodeDisplay();
}

function updateCodeDisplay() {
    const display = document.querySelector('.cont-display');
    if (display) {
        display.textContent = currentCode.padEnd(4, ' -').replace(/./g, (c, i) => 
            i < currentCode.length ? currentCode[i] : ' -'
        );
    }
}

async function submitCode() {
    if (!currentCaseId) return;
    
    try {
        const caseData = await getCaseByLevel(currentLevel);
        
        if (caseData && caseData.puzzle_code === currentCode) {
            alert('✅ ¡Código correcto! Has desbloqueado nueva información.');
        } else {
            alert('❌ Código incorrecto. Intenta de nuevo.');
        }
        
        clearCodeInput();
        
    } catch (error) {
        console.error('Error verificando código:', error);
        alert('❌ Error al verificar el código.');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initGame();
});

window.selectSuspect = selectSuspect;
window.verifyCulprit = verifyCulprit;
})();

