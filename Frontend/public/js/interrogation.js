import CONFIG from '../config.js';

const BackendURL = `${CONFIG.API_URL}`;

  const API_URL = `${CONFIG.API_URL}/interrogation`;
  const CASES_API_URL = `${CONFIG.API_URL}/cases`;
  const SUSPECTS_API_URL = `${CONFIG.API_URL}/suspects`;

  const params = new URLSearchParams(window.location.search);
  const levelId = params.get("id");

  let currentCaseId = null;
  let currentInterrogationId = null;

  const interrogationForm = document.getElementById("interrogation-form");
  const btnDelete = document.getElementById("delete-interrogation");
  const suspectsSelect = document.getElementById("suspects-select");
  const statementInput = document.getElementById("statement-text");
  const correctContradictionInput = document.getElementById("correct-contradiction");
  const wrongOption1Input = document.getElementById("wrong-option-1");
  const wrongOption2Input = document.getElementById("wrong-option-2");  
  const interrogationsList = document.getElementById("interrogations-list");

  async function loadCaseByLevel() {
    try {
      const res = await fetch(`${CASES_API_URL}?level_id=${levelId}`);
      const cases = await res.json();

      if (!cases || cases.length === 0) {
        console.error("No se encontró el caso para este nivel");
        return;
      }

      const activeCase = cases[0];
      currentCaseId = activeCase.id; 
    
      console.log("Case ID cargado con éxito:", currentCaseId);
    } catch (error) {
      console.error("Error cargando el caso:", error);
    }
  }

  async function loadSuspects() {
    if (!currentCaseId) return;

    const res = await fetch(`${SUSPECTS_API_URL}/case/${currentCaseId}`);
    const suspects = await res.json();

    suspectsSelect.innerHTML = `<option value="">Seleccionar sospechoso</option>`;

    suspects.forEach(s => {
      const option = document.createElement("option");
      option.value = s.id;
      option.textContent = s.name_suspect;
      suspectsSelect.appendChild(option);
    });
  }

  async function loadInterrogations() {
    if (!currentCaseId) return;

    const res = await fetch(`${API_URL}/case/${currentCaseId}`);
    const interrogations = await res.json();

    interrogationsList.innerHTML = "";

    interrogations.forEach(i => {
      const div = document.createElement("div");
      div.className = "box is-clickable mb-3";
      div.innerHTML = `
        <strong>${i.suspect}</strong>
        <p class="mt-2">${i.statement}</p>
      `;

      div.addEventListener("click", () => loadInterrogationIntoForm(i));
      interrogationsList.appendChild(div);
    });
  }

  function loadInterrogationIntoForm(i) {
    currentInterrogationId = i.id;
    statementInput.value = i.statement_text;
    correctContradictionInput.value = i.answer;

    if (i.suspect_id) {
          suspectsSelect.value = i.suspect_id;
      } else {
          const option = Array.from(suspectsSelect.options).find(opt => opt.text === i.name_suspect);
          if (option) suspectsSelect.value = option.value;
      }

    const wrongs = i.options.filter(
      o => o !== i.answer
    );

    wrongOption1Input.value = wrongs[0] || "";
    wrongOption2Input.value = wrongs[1] || "";

    btnDelete.hidden = false;
  }

  interrogationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      suspect_id: suspectsSelect.value,
      statement_text: statementInput.value,
      correct_contradiction: correctContradictionInput.value,
      wrong_option_1: wrongOption1Input.value,
      wrong_option_2: wrongOption2Input.value,
      case_id: currentCaseId
    };

    const method = currentInterrogationId ? "PUT" : "POST";
    const url = currentInterrogationId
      ? `${API_URL}/${currentInterrogationId}`
      : API_URL;

    try {
          const res = await fetch(url, {
              method,
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
          });

          if (res.ok) {
              resetForm();
              await loadInterrogations();
          } else {
              const err = await res.json();
              console.error("Error en servidor:", err);
          }
      } catch (error) {
          console.error("Error de conexión:", error);
      }
  });

  btnDelete.addEventListener("click", async () => {
    if (!currentInterrogationId) return;

    const confirmDelete = confirm("¿Seguro que querés borrar este interrogatorio?");
    if (!confirmDelete) return;

    await fetch(`${API_URL}/${currentInterrogationId}`, {
      method: "DELETE"
    });

    resetForm();
    loadInterrogations();
  });

  function resetForm() {
    currentInterrogationId = null;
    interrogationForm.reset();
    btnDelete.hidden = true;
    suspectsSelect.value = "";
  }

  document.addEventListener("DOMContentLoaded", async () => {
    await loadCaseByLevel();
    await loadSuspects();
    await loadInterrogations();
  });
  
window.loadInterrogationIntoForm = loadInterrogationIntoForm;
window.resetForm = resetForm;
window.loadInterrogations = loadInterrogations;

