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
                <td class="has-text-right"><button class="delete has-background-danger" onclick="deleteItemDrag(${item.id})"></button></td>
            `;

            table.appendChild(row);
        });

        const inputRow = document.createElement("tr");
        
        inputRow.innerHTML = `
            <td>1</td> <td><span class="is-light">Nuevo</span></td> <td>
                <input id="new-desc" class="input is-small" type="text" placeholder="Escribe la evidencia...">
            </td>
            
            <td>
                <div class="select is-small is-fullwidth">
                    <select id="new-cat">
                        <option value="Método">Método</option>
                        <option value="Oportunidad">Oportunidad</option>
                        <option value="Motivo">Motivo</option>
                    </select>
                </div>
            </td>
            
            <td class="has-text-right">
                <button class="button is-small is-success" onclick="crearItemDrag()">
                    <span class="icon is-small"><i class="fas fa-plus"></i></span>
                </button>
            </td>
        `;

        table.appendChild(inputRow);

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

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById("list-items")) {
        viewItemsDrag();
    } 
    else if (document.getElementById("table-dragdrop")) {
        viewItemsDragAdmin();
    }
});