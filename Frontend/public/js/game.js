
import CONFIG from './config.js';

const API_BASE_URL = `${CONFIG.API_URL}`;
let currentCaseId = null;
let selectedSuspectId = null;

window.addEventListener('caseReady', (event) => {
        currentCaseId = event.detail.caseId;
        console.log('game.js recibió el ID:', currentCaseId);
        loadGameData();
});

async function loadGameData() {
    if (!currentCaseId) return;
        try {
            await loadSuspects();
            setupEvents();
        } catch (error) {
            console.error('Error cargando sospechosos:', error);
        }
}

async function loadSuspects() {
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/case/${currentCaseId}`);
        const suspects = await response.json();
        
        if (suspects.length === 0) {
            showMessage('game-suspects-container', 'No hay sospechosos registrados.', 'warning');
            return;
        }

        renderSuspects(suspects, 'game-suspects-container', false);
        renderSuspects(suspects, 'final-suspects-container', true);
        
    } catch (error) {
        console.error("Error cargando sospechosos:", error);
    }
}

function renderSuspects(suspects, containerId, isFinalSection = false) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Contenedor no encontrado: ${containerId}`);
        return;
    }
    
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
                        ${suspect.name_suspect || 'Sospechoso'}
                    </h3>
                    <div class="content">
                        <p><strong>Relación:</strong> ${suspect.relation || 'No especificada'}</p>
                        <p><strong>Motivo:</strong> ${suspect.motive || 'No especificado'}</p>
                        <p><strong>Evidencia:</strong> ${suspect.evidence_text || 'No hay evidencia'}</p>
                    </div>
                </div>
            `;
        } else {
            column.innerHTML = `
                <div class="tarjeta p-4">
                    <h3 class="title is-5 mb-3 has-text-white">${suspect.name_suspect || 'Sin nombre'}</h3>
                    <div class="content">
                        <p><strong>Relación:</strong> ${suspect.relation || 'No especificada'}</p>
                        <p><strong>Motivo:</strong> ${suspect.motive || 'No especificado'}</p>
                        <p><strong>Evidencia:</strong> ${suspect.evidence_text || 'No hay evidencia'}</p>
                    </div>
                </div>
            `;
        }
        
        container.appendChild(column);
    });
}

function showLoading(containerId, message) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `
            <div class="column is-12">
                <div class="has-text-centered">
                    <p class="has-text-grey">${message}</p>
                </div>
            </div>
        `;
    }
}

function showMessage(containerId, message, type = 'info') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const typeClass = {
        'warning': 'is-warning',
        'danger': 'is-danger',
        'info': 'is-info',
        'success': 'is-success'
    }[type] || 'is-info';
    
    container.innerHTML = `
        <div class="column is-12">
            <div class="notification ${typeClass}">
                <p class="has-text-centered">${message}</p>
            </div>
        </div>
    `;
}

function selectSuspect(suspectId) {
    console.log(`Seleccionando sospechoso: ${suspectId}`);
    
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
        showModal('alert-modal');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/${selectedSuspectId}`);
        const suspect = await response.json();
        
        if (suspect.is_culprit) {
            showModal('success-modal');
        } else {
            showModal('retry-modal');
        }
    } catch (error) {
        console.error('Error en la verificación');
    }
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
        verifyBtn.classList.remove('is-primary');
        verifyBtn.classList.add('is-light');
    }
    
    document.getElementById('final-section').scrollIntoView({ behavior: 'smooth' });
}

function goToLevels() {
    window.location.href = 'levels.html';
}

function restartLevel() {
    window.location.reload();
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('is-active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('is-active');
    }
}

function setupEvents() {
    console.log('Configurando eventos...');
    
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', verifyCulprit);
    }
}

window.selectSuspect = selectSuspect;
window.verifyCulprit = verifyCulprit;
window.closeModal = closeModal;
window.reselectSuspect = reselectSuspect;
window.goToLevels = goToLevels;
window.restartLevel = restartLevel;
