const suspectsBackendURL = 'http://localhost:3000/suspects/case/1';


async function viewAllSuspects() {
    try {
        const response = await fetch(suspectsBackendURL);
        const data = await response.json();
        const table = document.getElementById("suspects-table");
        
        table.innerHTML = "";

        data.forEach(suspect => {
            const row = document.createElement("tr");
            const is_culpritText = suspect.is_culprit ? "Sí" : "No";
            row.innerHTML = `
                <td>${suspect.id}</td>
                <td>${suspect.case_id}</td>
                <td>${suspect.name_suspect}</td>
                <td>${suspect.relation}</td>
                <td>${suspect.motive}</td>
                <td>${suspect.evidence_text}</td>
                <td>${is_culpritText}</td>
                
                <td>
                    <button class="button is-info is-small" onclick="editSuspect(${suspect.id})">
                        Editar
                    </button>
                </td>

                <td>
                    <button class="button is-danger is-small" onclick="prepararBorrado(this)" data-suspect-id="${suspect.id}">
                        Borrar
                    </button>
                </td>
            `;

            table.appendChild(row);
        });

    } catch (error) {
        console.error("Hubo un error cargando sospechosos", error);
    }
}

document.addEventListener('DOMContentLoaded', () =>{

    if (document.getElementById('suspects-table')){
        viewAllSuspects();
    }
})