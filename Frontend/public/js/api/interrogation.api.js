import CONFIG from '../config.js';

const BackendURL = `${CONFIG.API_URL}`;
const params = new  URLSearchParams(window.location.search);
const levelId = params.get('id');
let currentCaseId = null;
let tryCompleted = false; 

async function interrogationGame() {
    if (!levelId) return;
    try{
        const response = await fetch(`${BackendURL}/cases?level_id=${levelId}`);

        if (!response.ok) throw new Error("Error fetching case");

        const cases = await response.json();

        if (cases.length === 0) return;
        
        currentCaseId = cases[0].id;

        if (document.getElementById("interrogation-container")) {
            loadInterrogation();
        }

    }catch(error){
        console.error("Error iniciando el interrogatorio", error);
    }
}

async function loadInterrogation() {
    try {
        const response = await fetch(`${BackendURL}/interrogation/case/${currentCaseId}`);
        if (!response.ok) throw new Error("Error fetching interrogation");

        const interrogation = await response.json();
        if (!interrogation || interrogation.length === 0) return;

        renderInterrogation(interrogation[0]);

    } catch (error) {
        console.error("Error cargando interrogatorio:", error);
    }
}

function renderInterrogation(data) {
    const container = document.getElementById("interrogation-container");
    container.innerHTML = "";

    const statement = document.createElement("div");
    statement.className = "interrogatorio-texto mb-4";
    statement.innerHTML = `<strong>Declaración del sospechoso:</strong> "${data.statement}"`;

    const optionsContainer = document.createElement("div");
    optionsContainer.className = "buttons is-flex is-flex-direction-column";

    const options = shuffleArray(
            data.options.map(opt => ({
            text: opt,
            correct: opt === data.answer
        }))
    );

    options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "button interrogation-option mb-2 is-fullwidth";
        btn.innerText = option.text;

        btn.addEventListener("click", () => handleAnswer(btn, option.correct));
        optionsContainer.appendChild(btn);
    });

    container.appendChild(statement);
    container.appendChild(optionsContainer);
}

function handleAnswer(button, isCorrect) {
    if (tryCompleted) return;
    tryCompleted = true;

    const buttons = document.querySelectorAll("#interrogation-container button");
    buttons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        button.classList.add("is-success");
        viewAlert("¡Correcto! Encontraste la contradicción", "success");
    } else {
        button.classList.add("is-danger");
        viewAlert("Incorrecto. Esa no es la contradicción", "danger");

        setTimeout(() => {
            button.classList.remove("is-danger");
            const msg = document.getElementById("interrogation-message");
            if (msg) msg.classList.add("is-hidden");
            buttons.forEach(btn => btn.disabled = false);
            tryCompleted = false;
        }, 2000);
    }
}

function viewAlert(texto, tipo = "warning") {
    const msg = document.getElementById("interrogation-message");
    if(!msg) return;

    msg.className = `notification is-${tipo}`;
    msg.innerText = texto;
    msg.classList.remove("is-hidden");
}

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

document.addEventListener("DOMContentLoaded", interrogationGame);
window.interrogationGame = interrogationGame;

