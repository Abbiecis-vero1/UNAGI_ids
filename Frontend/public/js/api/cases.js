import CONFIG from '../config.js';

const BackendURL = `${CONFIG.API_URL}`;
const params = new URLSearchParams(window.location.search);
const levelId = params.get('id');

let currentCaseId = null;

async function initGame() {
    if (!levelId) return;
    try {
        const response = await fetch(`${BackendURL}/cases?level_id=${levelId}`);
        if (!response.ok) throw new Error("Error fetching case");

        const cases = await response.json();

        if (cases.length > 0) {
            const data = cases[0];
            currentCaseId = data.id;
            await viewCasesGame();

            window.dispatchEvent(new CustomEvent('caseReady', { 
                detail: { caseId: currentCaseId } 
            }));
        } else {
            console.warn("No hay un caso creado para este nivel.");
        }
    } catch (error) {
        console.error("Error en initGame:", error);
    }
}

async function viewCasesGame() {
    try {
        const container = document.getElementById("container-cases");
        if (!container) return;

        const response = await fetch(`${BackendURL}/cases/${currentCaseId}`);
        const data = await response.json();
        container.innerHTML = `
            <h2 class="title is-4 mb-4">Informacion del Caso</h2>
            <p><strong>Victima:</strong> ${data.victim}</p>
            <p><strong>Escena:</strong> ${data.scene}</p>
            <p><strong>Causa de muerte:</strong> ${data.cause_of_death}</p>
            <p><strong>Elemento peculiar:</strong> ${data.peculiar_element}</p>
            <p><strong>El crimen ocurrió entre las:</strong> ${data.time_of_death_from} y las ${data.time_of_death_to} horas.</p>
            <h3 class="title is-5 mb-0 mt-3">Tu mision:</h3>
            <p>Completa todos los mini-juegos de investigación para reunir pruebas y determinar al culpable.</p>
        `;
    } catch (error) {
        console.error("Hubo un error cargando los datos del caso", error);
    }
}

document.addEventListener('DOMContentLoaded', initGame);

window.initGame = initGame;
window.viewCasesGame = viewCasesGame;