const itemsDragBackendURL = 'http://localhost:3000/game-drag/case/1';
//CAMBIAR URL CUANDO SE HAGA BACKEND DE NIVELES Y CASOS

async function viewItemsDrag() {
    try{
        const container = document.getElementById("list-items");
        if (!container) return;
        
        const response = await fetch(itemsDragBackendURL);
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

async function viewItemsDragAdmin(){
    try {
        const table = document.getElementById("table-dragdrop");
        if (!table) return;
        const response = await fetch(itemsDragBackendURL);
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
        const response = await fetch(`http://localhost:3000/game-drag/${id}`, {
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
        case_id: 1,
        description: document.getElementById("description").value,
        correct_category: document.getElementById("correct_category").value,
    };
    try{
        const response = await fetch('http://localhost:3000/game-drag', {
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

document.addEventListener('DOMContentLoaded', () => {

    if (document.getElementById("list-items")) {
        viewItemsDrag();
    } 
    
    else if (document.getElementById("table-dragdrop")) {
        viewItemsDragAdmin();
        const form = document.getElementById("form-create-items");

        if (form) {
            form.addEventListener("submit", createItemDrag);
        }
    }
});