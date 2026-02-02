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
        showSimpleAlert('⚠️ Selección requerida', 'Por favor, selecciona un sospechoso primero.');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/suspects/${selectedSuspectId}`);
        if (!response.ok) throw new Error('Error al obtener sospechoso');
        
        const suspect = await response.json();
        const suspectName = suspect.name_suspect || 'El sospechoso';
        
        if (suspect.is_culprit) {
            showSuccessDialog(suspectName);
        } else {
            showRetryDialog(suspectName);
        }
        
    } catch (error) {
        console.error('Error verificando:', error);
        showSimpleAlert('❌ Error', 'Error al verificar. Intenta de nuevo.');
    }
}

function showSuccessDialog(suspectName) {
    const modalHTML = `
        <div class="modal is-active" id="success-modal">
            <div class="modal-background"></div>
            <div class="modal-card">
                <header class="modal-card-head">
                    <p class="modal-card-title">🎉 ¡Felicidades!</p>
                </header>
                <section class="modal-card-body">
                    <div class="content has-text-centered">
                        <h3 class="title is-4 mb-4">✅ ¡Correcto!</h3>
                        <p class="is-size-5 mb-4">${suspectName} es el culpable.</p>
                        <p class="mb-5">🎊 ¡Caso resuelto exitosamente!</p>
                        
                        <div class="notification is-success is-light">
                            <p><strong>Nivel ${currentLevel} completado</strong></p>
                        </div>
                    </div>
                </section>
                <footer class="modal-card-foot is-justify-content-center">
                    <button class="button is-primary mr-3" onclick="goToLevels()">
                        <span class="icon">
                            <i class="fas fa-list"></i>
                        </span>
                        <span>Volver a Niveles</span>
                    </button>
                    <button class="button is-info" onclick="restartLevel()">
                        <span class="icon">
                            <i class="fas fa-redo"></i>
                        </span>
                        <span>Reiniciar Nivel</span>
                    </button>
                </footer>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function showRetryDialog(suspectName) {
    const modalHTML = `
        <div class="modal is-active" id="retry-modal">
            <div class="modal-background"></div>
            <div class="modal-card">
                <header class="modal-card-head">
                    <p class="modal-card-title">❌ Incorrecto</p>
                </header>
                <section class="modal-card-body">
                    <div class="content has-text-centered">
                        <h3 class="title is-4 mb-4">🔍 Sigue investigando</h3>
                        <p class="is-size-5 mb-4">${suspectName} no es el culpable.</p>
                        <p class="mb-5">Revisa las evidencias y declaraciones cuidadosamente.</p>
                        
                        <div class="notification is-warning is-light">
                            <p><strong>¿Qué deseas hacer?</strong></p>
                        </div>
                    </div>
                </section>
                <footer class="modal-card-foot is-justify-content-center">
                    <button class="button is-warning mr-3" onclick="reselectSuspect()">
                        <span class="icon">
                            <i class="fas fa-user-edit"></i>
                        </span>
                        <span>Volver a Seleccionar</span>
                    </button>
                    <button class="button is-primary" onclick="goToLevels()">
                        <span class="icon">
                            <i class="fas fa-list"></i>
                        </span>
                        <span>Ir a Niveles</span>
                    </button>
                </footer>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function showSimpleAlert(title, message) {
    const alertHTML = `
        <div class="modal is-active" id="alert-modal">
            <div class="modal-background"></div>
            <div class="modal-card">
                <header class="modal-card-head">
                    <p class="modal-card-title">${title}</p>
                </header>
                <section class="modal-card-body">
                    <div class="content has-text-centered">
                        <p class="is-size-5">${message}</p>
                    </div>
                </section>
                <footer class="modal-card-foot is-justify-content-center">
                    <button class="button is-primary" onclick="closeModal('alert-modal')">
                        <span>Aceptar</span>
                    </button>
                </footer>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', alertHTML);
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

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.remove();
    }
}

function setupEvents() {
    console.log('🔧 Configurando eventos...');
    
    const verifyBtn = document.getElementById('btn-verify-culprit');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', verifyCulprit);
    }
    
    const codeButtons = document.querySelectorAll('.boton-code');
    if (codeButtons.length > 0) {
        console.log('✅ Botones de código detectados');
    }
}

function addModalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .modal-card {
            width: 90%;
            max-width: 500px;
        }
        
        .modal-card-head {
            justify-content: center;
            border-bottom: 2px solid rgba(255, 255, 255, 0.1);
        }
        
        .modal-card-title {
            font-size: 1.5rem;
            margin: 0;
        }
        
        .modal-card-foot {
            border-top: 2px solid rgba(255, 255, 255, 0.1);
            padding: 1.5rem;
            flex-wrap: wrap;
            gap: 15px;
        }
        
        .modal-card-foot .button {
            min-width: 180px;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .modal-card-foot .button:hover {
            transform: translateY(-3px);
            box-shadow: 0 7px 20px rgba(0, 0, 0, 0.3);
        }
        
        .modal-card-body {
            padding: 2rem;
        }
        
        @media (max-width: 768px) {
            .modal-card {
                width: 95%;
                margin: 0 10px;
            }
            
            .modal-card-foot {
                flex-direction: column;
                align-items: center;
            }
            
            .modal-card-foot .button {
                width: 100%;
                max-width: 250px;
                margin: 5px 0;
            }
            
            .modal-card-foot .button.mr-3 {
                margin-right: 0 !important;
            }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', function() {
    addModalStyles();
    
    if (!document.querySelector('link[href*="fontawesome"]')) {
        const faLink = document.createElement('link');
        faLink.rel = 'stylesheet';
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css';
        document.head.appendChild(faLink);
    }
    
    initGame();
});

window.selectSuspect = selectSuspect;
window.verifyCulprit = verifyCulprit;
window.closeModal = closeModal;
window.reselectSuspect = reselectSuspect;
window.goToLevels = goToLevels;
window.restartLevel = restartLevel;