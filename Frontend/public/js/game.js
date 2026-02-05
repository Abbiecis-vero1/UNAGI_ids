
import CONFIG from './config.js';

const API_BASE_URL = `${CONFIG.API_URL}`;
let currentCaseId = null;
let selectedSuspectId = null;
let currentCode = '';
let currentLevel = null;

async function initGame() {
    currentLevel = getLevelFromURL();
    console.log('Iniciando nivel:', currentLevel);
    
    await loadCaseData();
    updateTitle();
    setupEvents();
}

window.addEventListener('caseReady', (event) => {
    currentCaseId = event.detail.caseId;
    console.log('game.js recibió el ID por evento:', currentCaseId);
    loadGameDataFromEvent();
});

async function loadGameDataFromEvent() {
    if (!currentCaseId) return;
    try {
        await loadSuspects();
    } catch (error) {
        console.error('Error cargando datos desde evento:', error);
    }
}


async function loadCaseData() {
    try {
        const caseData = await getCaseByLevel(currentLevel);
        if (!caseData) {
            showMessage('game-suspects-container', '⚠️ Caso no configurado', 'Este nivel no tiene caso asignado.', 'warning');
            return;
        }
        
        currentCaseId = caseData.id;
        updateCaseInfo(caseData);
        await loadSuspects();
        
    } catch (error) {
        showMessage('game-suspects-container', '❌ Error', 'No se pudo cargar el caso.', 'danger');
    }
}

async function loadSuspects() {
    if (!currentCaseId) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/case/${currentCaseId}`);
        const suspects = await response.json();
        
        if (suspects.length === 0) {
            showMessage('game-suspects-container', '🕵️ No hay sospechosos', 'Este caso no tiene sospechosos configurados.', 'warning');
            return;
        }
        
        renderSuspects(suspects, 'game-suspects-container', false);
        renderSuspects(suspects, 'final-suspects-container', true);
        
    } catch (error) {
        showMessage('game-suspects-container', '❌ Error', 'No se pudieron cargar los sospechosos.', 'danger');
    }
}

async function getCaseByLevel(levelId) {
    try {
        const response = await fetch(`${API_BASE_URL}/cases/${levelId}`);
        return response.ok ? await response.json() : null;
    } catch (error) {
        return null;
    }
}

async function getSuspectById(suspectId) {
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/${suspectId}`);
        return response.ok ? await response.json() : null;
    } catch (error) {
        return null;
    }
}


function renderSuspects(suspects, containerId, isFinalSection = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    suspects.forEach(suspect => {
        const column = document.createElement('div');
        column.className = 'column';

        if (isFinalSection) {
            column.innerHTML = `
                <div class="tarjeta p-4 suspect-final-card" 
                     data-suspect-id="${suspect.id}"
                     style="background-color: var(--third-color); cursor: pointer;"
                     onclick="selectSuspect(${suspect.id})">
                    <h3 class="title is-5 has-text-white has-text-centered mb-3">
                        ${suspect.name_suspect || suspect.name || 'Sospechoso'}
                    </h3>
                    <div class="content">
                        <p><strong>Relación:</strong> ${suspect.relation || 'No especificada'}</p>
                        <p><strong>Motivo:</strong> ${suspect.motive || 'No especificado'}</p>
                        <p><strong>Evidencia:</strong> ${suspect.evidence_text || 'No hay evidencia'}</p>
                    </div>
                </div>`;
        } else {
            column.innerHTML = `
                <div class="tarjeta p-4">
                    <h3 class="title is-5 mb-3 has-text-white">${suspect.name_suspect || 'Sin nombre'}</h3>
                    <div class="content">
                        <p><strong>Relación:</strong> ${suspect.relation || 'No especificada'}</p>
                        <p><strong>Motivo:</strong> ${suspect.motive || 'No especificado'}</p>
                        <p><strong>Evidencia:</strong> ${suspect.evidence_text || 'No hay evidencia'}</p>
                    </div>
                </div>`;
        }
        container.appendChild(column);
    });
}

function updateCaseInfo(caseData) {
    const fields = [
        { id: 'case-victim', value: caseData.victim },
        { id: 'case-scene', value: caseData.scene },
        { id: 'case-cause', value: caseData.cause_of_death },
        { id: 'case-peculiar', value: caseData.peculiar_element },
        { id: 'case-time-from', value: caseData.time_of_death_from },
        { id: 'case-time-to', value: caseData.time_of_death_to }
    ];
    
    fields.forEach(field => {
        const element = document.getElementById(field.id);
        if (element) {
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName)) {
                element.value = field.value || '';
            } else {
                element.textContent = field.value || '';
            }
        }
    });
}

function showMessage(containerId, title, message, type = 'info') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const typeClass = {
        'warning': 'is-warning', 'danger': 'is-danger', 'info': 'is-info', 'success': 'is-success'
    }[type] || 'is-info';
    
    container.innerHTML = `
        <div class="column is-12">
            <div class="notification ${typeClass}">
                <p class="has-text-centered"><strong>${title}</strong><br>${message}</p>
            </div>
        </div>`;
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
    
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.disabled = false;
        verifyBtn.classList.remove('is-light');
        verifyBtn.classList.add('is-primary');
    }
}

async function verifyCulprit() {
    if (!selectedSuspectId) {
        if (document.getElementById('alert-modal')) showModal('alert-modal');
        else alert('⚠️ Por favor, selecciona un sospechoso primero');
        return;
    }
    
    try {
        const suspect = await getSuspectById(selectedSuspectId);
        if (!suspect) return;
        
        if (suspect.is_culprit) {
            if (document.getElementById('success-modal')) showModal('success-modal');
            else alert(`✅ ¡Correcto! ${suspect.name || suspect.name_suspect} es el culpable.\n\n🎉 ¡Caso resuelto!`);
        } else {
            if (document.getElementById('retry-modal')) showModal('retry-modal');
            else alert(`❌ Incorrecto. ${suspect.name || suspect.name_suspect} no es el culpable.`);
        }
    } catch (error) {
        console.error('Error en la verificación');
    }
}


function handleCodeInput(number) {
    if (currentCode.length < 4) {
        currentCode += number;
        updateCodeDisplay();
    }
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
    const codeMessage = document.getElementById('code-message');
    if (!codeMessage) return;

    try {
        const response = await fetch(`${API_BASE_URL}/game-code/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ caseId: currentCaseId, inputCode: currentCode })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            codeMessage.innerHTML = `✅ ¡Código correcto!<br>🔍 <strong>Evidencia:</strong> ${data.clue || 'Sigue avanzando.'}`;
            codeMessage.className = 'notification is-success mb-3';
            codeMessage.classList.remove('is-hidden');
            setTimeout(() => {
                const teclado = document.querySelector('.cont-code');
                if (teclado) teclado.classList.add('is-hidden');
            }, 5000);
        } else {
            codeMessage.textContent = '❌ Código incorrecto.';
            codeMessage.className = 'notification is-warning mb-3';
            codeMessage.classList.remove('is-hidden');
            clearCodeInput();
        }
    } catch (error) {
        codeMessage.className = 'notification is-danger mb-3';
        codeMessage.classList.remove('is-hidden');
    }
}


function getLevelFromURL() {
    const params = new URLSearchParams(window.location.search);
    const level = params.get('id');
    return level ? parseInt(level) : 1; 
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

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('is-active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('is-active');
}

function reselectSuspect() {
    closeModal('retry-modal');
    selectedSuspectId = null;
    document.querySelectorAll('.suspect-final-card').forEach(card => {
        card.style.border = 'none';
        card.style.boxShadow = 'none';
    });
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.disabled = true;
        verifyBtn.classList.replace('is-primary', 'is-light');
    }
    document.getElementById('final-section')?.scrollIntoView({ behavior: 'smooth' });
}

function setupEvents() {
    
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) verifyBtn.onclick = verifyCulprit;

    
    document.querySelectorAll('.boton-code').forEach(btn => {
        btn.onclick = function() { handleCodeInput(this.textContent.trim()); };
    });

    
    const clearBtn = document.querySelector('.cont-code button.is-light');
    if (clearBtn) clearBtn.onclick = clearCodeInput;

    const submitBtn = document.querySelector('.cont-code button.is-primary');
    if (submitBtn) submitBtn.onclick = submitCode;
}



document.addEventListener('DOMContentLoaded', initGame);

window.selectSuspect = selectSuspect;
window.verifyCulprit = verifyCulprit;
window.submitCode = submitCode;
window.closeModal = closeModal;
window.reselectSuspect = reselectSuspect;
window.goToLevels = () => window.location.href = 'levels.html';
window.restartLevel = () => window.location.reload();
window.handleCodeInput = handleCodeInput;
window.clearCodeInput = clearCodeInput;


