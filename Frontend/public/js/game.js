const API_BASE_URL = 'http://localhost:3000';

let currentLevel = 1;
let currentCaseId = null;
let selectedSuspectId = null;

async function initGame() {
    currentLevel = getLevelFromURL();
    console.log('🎮 Iniciando nivel:', currentLevel);

    await loadCaseData();
    
    setupEvents();
    
    updateTitle();
}

async function loadCaseData() {
    try {
async function initGame() {
    currentLevel = getLevelFromURL();
    console.log('🎮 Iniciando nivel:', currentLevel);
    
    await loadCaseData();
    
    setupEvents();
    
    updateTitle();
}
      
async function loadCaseData() {
    try {
        const caseData = await getCaseByLevel(currentLevel);
        console.log("📦 caseData:", caseData);
        
        if (!caseData) {
            showMessage('game-suspects-container', '⚠️ Caso no configurado', 'Este nivel no tiene caso asignado.', 'warning');
            return;
        }
        
        currentCaseId = caseData.id;
        
        updateCaseInfo(caseData);

        await loadSuspects();
        
    } catch (error) {
        console.error('❌ Error cargando caso:', error);
        showMessage('game-suspects-container', '❌ Error', 'No se pudo cargar el caso.', 'danger');
    }
}

async function loadSuspects() {
    if (!currentCaseId) return;
    
    try {
        const suspects = await getSuspectsByCase(currentCaseId);
        
        if (suspects.length === 0) {
            showMessage('game-suspects-container', '🕵️ No hay sospechosos', 'Este caso no tiene sospechosos configurados.', 'warning');
            return;
        }
        
        showSuspects(suspects, 'game-suspects-container', false);
        showSuspects(suspects, 'final-suspects-container', true);
        
    } catch (error) {
        console.error('❌ Error cargando sospechosos:', error);
        showMessage('game-suspects-container', '❌ Error', 'No se pudieron cargar los sospechosos.', 'danger');
    }
}

async function getCaseByLevel(levelId) {
    try {
        const response = await fetch(`${API_BASE_URL}/cases/level/${levelId}`);
        
        if (response.status === 404) {
            return null; 
        }
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const cases = await response.json();
        return cases.length ? cases[0] : null;

    } catch (error) {
        console.error('Error en getCaseByLevel:', error);
        return null;
    }
}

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

function showSuspects(suspects, containerId, isFinalSection = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    let html = '';
    
    suspects.forEach(suspect => {
        if (isFinalSection) {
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

function updateCaseInfo(caseData) {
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

function selectSuspect(suspectId) {
    document.querySelectorAll('.suspect-final-card').forEach(card => {
        card.style.border = 'none';
        card.style.boxShadow = 'none';
    });
    
    const selectedCard = document.querySelector(`.suspect-final-card[data-suspect-id="${suspectId}"]`);
    if (selectedCard) {
        selectedCard.style.border = '3px solid #9c76a2';
        selectedCard.style.boxShadow = '0 0 15px rgba(156, 118, 162, 0.5)';
    }
    
    selectedSuspectId = suspectId;
    
    enableVerifyButton();
}

function enableVerifyButton() {
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.disabled = false;
        verifyBtn.classList.remove('is-light');
        verifyBtn.classList.add('is-primary');
    }
}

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
        } else {
            alert(`❌ Incorrecto. ${suspect.name} no es el culpable.\n\n🔍 Sigue investigando...`);
        }
        
    } catch (error) {
        console.error('Error verificando:', error);
        alert('❌ Error al verificar. Intenta de nuevo.');
    }
}

function getLevelFromURL() {
    const params = new URLSearchParams(window.location.search);
    const level = params.get('id');
    return level ? parseInt(id) : 1;
}

function updateTitle() {
    const titleElement = document.querySelector('h1.title');
    if (titleElement) {
        const currentText = titleElement.textContent;
        if (!currentText.includes('Nivel')) {
            titleElement.textContent = `Nivel ${currentLevel}: ${currentText}`;
        }
    }
}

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

function setupEvents() {
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', verifyCulprit);
    }
    
    const codeButtons = document.querySelectorAll('.boton-code');
    codeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            handleCodeInput(this.textContent);
        });
    });
    
    const clearBtn = document.querySelector('button.is-light');
    if (clearBtn && clearBtn.textContent.includes('C')) {
        clearBtn.addEventListener('click', clearCodeInput);
    }
    
    const submitBtn = document.querySelector('button.is-primary');
    if (submitBtn && (submitBtn.textContent.includes('↵') || submitBtn.textContent.includes('Enter'))) {
        submitBtn.addEventListener('click', submitCode);
    }
}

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