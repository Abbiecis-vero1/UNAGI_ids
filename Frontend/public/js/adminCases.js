const API_URL = "http://localhost:3000/cases";

const casesList = document.getElementById("cases-list");
const form = document.getElementById("add-case-form");

async function fetchCases() {
    const res = await fetch(API_URL);
    const data = await res.json();
}

    casesList.innerHTML = '';

    data.forEach(c => {
        const caseDiv = document.createElement('div');
        caseDiv.classList.add('case-item');
        caseDiv.innerHTML = `
            <p>${c.victim} - ${c.scene} - ${c.cause_of_death} - ${c.peculiar_element} - ${c.time_of_death_from} - ${c.time_of_death_to}</p>
            <button class="delete-btn">Borrar</button>
            <button class="edit-btn">Editar</button>
        `;

        caseDiv.querySelector('.delete-btn').onclick = async () => {
            await fetch(`${API_URL}/${c.id}`, {
                method: 'DELETE'
            });
            fetchCases(); 
        };

        caseDiv.querySelector('.edit-btn').onclick = () => {
            showUpdateForm(c);
        };

        casesList.appendChild(caseDiv);
    });

addCaseForm.onsubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(addCaseForm);
    const data = Object.fromEntries(formData.entries());

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    addCaseForm.reset();
    fetchCases(); 
};

function showUpdateForm(c) {
    const updateForm = document.createElement('form');
    updateForm.innerHTML = `
        <h3>Editar Caso</h3>
        <input name="victim" value="${c.victim}" required />
        <input name="scene" value="${c.scene}" required />
        <input name="cause_of_death" value="${c.cause_of_death}" required />
        <input name="peculiar_element" value="${c.peculiar_element}" required />
        <input type="time" name="time_of_death_from" value="${c.time_of_death_from}" required />
        <input type="time" name="time_of_death_to" value="${c.time_of_death_to}" required />
        <button type="submit">Actualizar</button>
        <button type="button" id="cancel-update">Cancelar</button>
    `;

    document.body.appendChild(updateForm);

    updateForm.onsubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(updateForm);
        const data = Object.fromEntries(formData.entries());

        await fetch(`${API_URL}/${c.id}`, {
            method: 'PUT', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        updateForm.remove();
        fetchCases();
    };
}

fetchCases();
