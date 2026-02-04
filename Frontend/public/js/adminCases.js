
  import CONFIG from './config.js';
  
  const API_URL = `${CONFIG.API_URL}/cases`;
  const params = new URLSearchParams(window.location.search);
  const levelId = params.get("id");
  let currentCaseId = null;

  const btnSave = document.getElementById("save-case");
  const btnDelete = document.getElementById("delete-case");
  const puzzleInput = document.getElementById("case-puzzle-code");
  const victimInput = document.getElementById("case-victim");
  const sceneInput = document.getElementById("case-scene");
  const peculiarInput = document.getElementById("case-peculiar");
  const causeInput = document.getElementById("case-cause");
  const timeFromInput = document.getElementById("case-time-from");
  const timeToInput = document.getElementById("case-time-to");
  const pistaInput = document.getElementById("case-pista");

  async function loadCase(caseId) {

    const res = await fetch(`${API_URL}/${caseId}`);
    if (!res.ok) return;

    const c = await res.json();
    currentCaseId = c.id;

    puzzleInput.value = c.puzzle_code;
    victimInput.value = c.victim;
    sceneInput.value = c.scene;
    peculiarInput.value = c.peculiar_element;
    causeInput.value = c.cause_of_death;
    timeFromInput.value = c.time_of_death_from;
    timeToInput.value = c.time_of_death_to;
    pistaInput.value = c.pista_puzzle;
  }

  async function loadCaseByLevel() {
    const res = await fetch(`${API_URL}?level_id=${levelId}`);
    if (!res.ok) return;

    const cases = await res.json();
    if (cases.length === 0) return;

    loadCase(cases[0].id);
  }

  function clearForm() {
    puzzleInput.value = "";
    victimInput.value = "";
    sceneInput.value = "";
    peculiarInput.value = "";
    causeInput.value = "";
    timeFromInput.value = "";
    timeToInput.value = "";
  }

  btnSave.addEventListener("click", async (e) => {
    e.preventDefault();

    const data = {
      level_id: levelId, 
      puzzle_code: puzzleInput.value,
      victim: victimInput.value,
      scene: sceneInput.value,
      peculiar_element: peculiarInput.value,
      cause_of_death: causeInput.value,
      time_of_death_from: timeFromInput.value,
      time_of_death_to: timeToInput.value,
      pista_puzzle: pistaInput.value
    };

    if (!levelId) {
      alert("No hay nivel asociado al caso");
      return;
    }

    const url = currentCaseId
        ? `${API_URL}/${currentCaseId}`
        : API_URL;

    const method = currentCaseId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!res.ok) throw new Error();

      const resultData = await res.json();
      if (!currentCaseId) {
          currentCaseId = resultData.id; 
      }

      alert(
        currentCaseId
          ? "Caso actualizado correctamente"
          : "Caso creado correctamente"
      );
      window.location.href = "levels-panel.html";

    } catch {
      alert ("Error al guardar el caso");
    }});

  btnDelete.addEventListener("click", async () => {
    if (!currentCaseId) return;

    if (!confirm("Seguro queres borrar este caso?")) return;

    try {
      const res = await fetch(`${API_URL}/${currentCaseId}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error();

      alert ("Caso borrado exitosamente");
    
      clearForm();
      currentCaseId = null;
      window.location.href = "levels-panel.html";

    } catch {
      alert("Error al borrar el caso");
      }
  });
  if (levelId) {
  loadCaseByLevel();
  }

window.loadCase = loadCase;
window.clearForm = clearForm;