import CONFIG from '../config.js';

const BackendURL = `${CONFIG.API_URL}`;
const params = new  URLSearchParams(window.location.search);
const levelIdParam = params.get('id');

let currentCaseIdForDrag = null;

async function initEvidenceSystem() {
    if (!levelIdParam) return;

    try {
        const response = await fetch(`${BackendURL}/cases?level_id=${levelIdParam}`);
        
        if (!response.ok) throw new Error("Error fetching case");
        
        const cases = await response.json();

        if (cases.length > 0) {
            currentCaseIdForDrag = cases[0].id;
            
            if (document.getElementById("list-items")) {
                viewItemsDrag(); 
                initDropZones();
                document.getElementById("btn-verify").addEventListener("click", checkAnswers);
            } 
            else if (document.getElementById("table-dragdrop")) {
                viewItemsDragAdmin();
                const form = document.getElementById("form-create-items");
                if (form) form.addEventListener("submit", createItemDrag);
            }
        } else {
            console.log("Este nivel no tiene un caso creado");
        }

    } catch (error) {
        console.error("Error inicializando items:", error);
    }
}

async function viewItemsDrag() {
    try{
        const container = document.getElementById("list-items");
        if (!container) return;
        
        const response = await fetch(`${BackendURL}/game-drag/case/${currentCaseIdForDrag}`);
        const data = await response.json();
        container.innerHTML = '';

        data.forEach(item => {
            const card = document.createElement("div");
            card.className = "opcion-evidencia p-2 mb-3";
            card.innerText = item.description;
            card.setAttribute("draggable", "true");
            card.dataset.id = item.id;
            card.dataset.correctCategory = item.correct_category; 

            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData("text/plain", item.id);
                e.dataTransfer.effectAllowed = "move";
                e.target.classList.add("is-dragging");
            });

            card.addEventListener('dragend', (e) => {
                e.target.classList.remove("is-dragging");
            });

            container.appendChild(card);
        });
        
    } catch(error){
        console.error("hubo un error cargando los items del juego", error);
    }
    
}

function initDropZones() {
    const zones = document.querySelectorAll(".zona-categoria");

    zones.forEach(zone => {

        zone.addEventListener("dragover", (e) => {
            e.preventDefault();
            zone.classList.add("is-over");
        });

        zone.addEventListener("dragleave", () => {
            zone.classList.remove("is-over");
        });

        zone.addEventListener("drop", (e) => {
            e.preventDefault();
            zone.classList.remove("is-over");

            const itemId = e.dataTransfer.getData("text/plain");
            const item = document.querySelector(`[data-id='${itemId}']`);

            if (!item) return;

            zone.appendChild(item);
            item.classList.add("item-colocado");
        });
    });
}

function allEvidencePlaced() {
    const totalItems = document.querySelectorAll(".opcion-evidencia").length;
    const placedItems = document.querySelectorAll(".zona-categoria .opcion-evidencia").length;

    return totalItems > 0 && totalItems === placedItems;
}

function viewAlert(texto, tipo = "warning") {
    const msg = document.getElementById("game-message");

    msg.className = `notification is-${tipo}`;
    msg.innerText = texto;
    msg.classList.remove("is-hidden");

    setTimeout(() => {
        msg.classList.add("is-hidden");
    }, 3000);
}


function checkAnswers() {
    let tryCompleted = false;

    if(tryCompleted) return;
    
    if(!allEvidencePlaced()){
        viewAlert("Debes ubicar todas las opciones");
        return;
    }

    const zones = document.querySelectorAll(".zona-categoria");

    let correct = 0;
    let total = 0;

    zones.forEach(zona => {
        const category = zona.dataset.category;
        const items = zona.querySelectorAll(".opcion-evidencia");

        items.forEach(item => {
            total++;
            if (item.dataset.correctCategory === category) {
                item.classList.add("correcto");
                item.classList.remove("incorrecto");
                correct++;
            } else {
                item.classList.add("incorrecto");
                item.classList.remove("correcto");
            }
        });
    });
    tryCompleted = true;
    document.getElementById("btn-verify").disabled = true;
    viewAlert(`Resultado: ${correct} de ${total} correctas`);
}


async function viewItemsDragAdmin(){
    try {
        const table = document.getElementById("table-dragdrop");
        if (!table) return;
        const response = await fetch(`${BackendURL}/game-drag/case/${currentCaseIdForDrag}`);
        const data = await response.json();
        
        table.innerHTML = "";

        data.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${item.case_id}</td>
                <td>${item.id}</td>
                <td>${item.description}</td>
                <td>${item.correct_category}</td>
                <td class="has-text-right"><button class="delete has-background-danger" type="button" onclick="deleteItemDrag(${item.id})"></button></td>
            `;

            table.appendChild(row);
        });
    } catch (error) {
        console.error("Hubo un error cargando usuarios", error);
    }
}

async function deleteItemDrag(id) {
    if(!confirm("¿Seguro que quieres borrar esta evidencia?")) return;

    try {
        const response = await fetch(`${BackendURL}/game-drag/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            viewItemsDragAdmin();
        } else {
            alert("Error al borrar");
        }
    } catch (error) {
        console.error(error);
    }
}

async function createItemDrag(event){
    event.preventDefault(); 

    const newItem = {
        case_id: currentCaseIdForDrag,
        description: document.getElementById("description").value,
        correct_category: document.getElementById("correct_category").value,
    };

    try{
        const response = await fetch(`${BackendURL}/game-drag`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newItem)
        });
        if (response.ok) {
            viewItemsDragAdmin();

        } else {
            alert("Hubo un error al insertar el item.");
        }
    } catch(error){
        console.error("Error:", error);
        alert("Error de conexion");
    }
}

document.addEventListener('DOMContentLoaded', initEvidenceSystem);
window.deleteItemDrag = deleteItemDrag;
window.checkAnswers = checkAnswers;