const API_BASE_URL = 'http://localhost:3000';

let currentLevel = 1;
let currentCaseId = null;
let selectedSuspectId = null;

async function initGame() {
    console.log('🎮 Iniciando juego...');
    
    const params = new URLSearchParams(window.location.search);
    currentLevel = params.get('level') ? parseInt(params.get('level')) : 1;
    console.log('📊 Nivel:', currentLevel);
    
    document.getElementById('game-title').textContent = `Nivel ${currentLevel}: Academia de Detectives`;
    
    await loadGameData();
    
    setupEvents();
}

async function loadGameData() {
    console.log('🔍 Cargando datos del juego...');
    
    try {
        const caseData = await getCaseByLevel(currentLevel);
        
        if (!caseData) {
            console.error('❌ No se encontró caso para este nivel');
            showMessage('game-suspects-container', 'Este nivel no tiene caso asignado.', 'warning');
            return;
        }
        
        console.log('✅ Caso encontrado:', caseData);
        currentCaseId = caseData.id;
        
        updateCaseInfo(caseData);

        await loadSuspects();
        
    } catch (error) {
        console.error('❌ Error cargando datos:', error);
        showMessage('game-suspects-container', 'Error al cargar los datos.', 'danger');
    }
}

async function getCaseByLevel(levelId) {
    try {
        console.log(`🔍 Buscando caso para nivel ${levelId}...`);
        
        const response = await fetch(`${API_BASE_URL}/cases/level/${levelId}`);
        
        if (response.ok) {
            return await response.json();
        }
        
        const allCasesResponse = await fetch(`${API_BASE_URL}/cases`);
        if (!allCasesResponse.ok) throw new Error('Error al obtener casos');
        
        const allCases = await allCasesResponse.json();
        
        const foundCase = allCases.find(c => c.level_id == levelId);
        
        return foundCase || null;
        
    } catch (error) {
        console.error('Error en getCaseByLevel:', error);
        return null;
    }
}

async function loadSuspects() {
    if (!currentCaseId) {
        console.error('❌ No hay case_id');
        return;
    }
    
    console.log(`🕵️ Cargando sospechosos para caso ${currentCaseId}...`);
    
    try {
        showLoading('game-suspects-container', 'Buscando sospechosos...');
        showLoading('final-suspects-container', 'Preparando selección...');
        
        const response = await fetch(`${API_BASE_URL}/suspects/case/${currentCaseId}`);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const suspects = await response.json();
        console.log(`📊 Sospechosos encontrados: ${suspects.length}`);
        
        if (suspects.length === 0) {
            showMessage('game-suspects-container', 'No hay sospechosos en este caso.', 'warning');
            showMessage('final-suspects-container', 'No hay sospechosos para seleccionar.', 'warning');
            return;
        }
        
        renderSuspects(suspects, 'game-suspects-container', false);
        renderSuspects(suspects, 'final-suspects-container', true);
        
    } catch (error) {
        console.error('❌ Error cargando sospechosos:', error);
        showMessage('game-suspects-container', 'Error al cargar los sospechosos.', 'danger');
        showMessage('final-suspects-container', 'Error al cargar los sospechosos.', 'danger');
    }
}

function renderSuspects(suspects, containerId, isFinalSection = false) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`❌ Contenedor no encontrado: ${containerId}`);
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

function updateCaseInfo(caseData) {
    console.log('📝 Actualizando información del caso...');
    
    const fieldMap = {
        'case-victim': caseData.victim || 'No especificado',
        'case-scene': caseData.scene || 'No especificado',
        'case-cause': caseData.cause_of_death || 'No especificado',
        'case-peculiar': caseData.peculiar_element || 'No especificado',
        'case-time-from': caseData.time_of_death_from || 'No especificado',
        'case-time-to': caseData.time_of_death_to || 'No especificado',
        'case-puzzle-code': caseData.puzzle_code || 'No especificado'
    };
    
    Object.keys(fieldMap).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = fieldMap[id];
        }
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
    console.log(`🎯 Seleccionando sospechoso: ${suspectId}`);
    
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
        if (!response.ok) throw new Error('Error al obtener sospechoso');
        
        const suspect = await response.json();
        const suspectName = suspect.name_suspect || 'El sospechoso';
        
        if (suspect.is_culprit) {
            document.getElementById('success-suspect-name').textContent = `${suspectName} es el culpable.`;
            document.getElementById('success-level-text').textContent = `Nivel ${currentLevel} completado`;
            showModal('success-modal');
        } else {
            document.getElementById('retry-suspect-name').textContent = `${suspectName} no es el culpable.`;
            showModal('retry-modal');
        }
        
    } catch (error) {
        console.error('Error verificando:', error);
        showModal('alert-modal');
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
    console.log('🔧 Configurando eventos...');
    
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', verifyCulprit);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initGame();
});

window.selectSuspect = selectSuspect;
window.verifyCulprit = verifyCulprit;
window.closeModal = closeModal;
window.reselectSuspect = reselectSuspect;
window.goToLevels = goToLevels;
window.restartLevel = restartLevel;