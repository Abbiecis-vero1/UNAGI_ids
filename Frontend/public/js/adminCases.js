(() => { // <--- INICIO DE LA CÁPSULA
  const API_URL = "http://localhost:3000/cases";
  let currentCaseId = null;
  const levelId = 1; // Ahora este levelId es privado de este archivo

  const casesSelect = document.getElementById("cases-select");
  const btnSave = document.getElementById("save-case");
  const btnDelete = document.getElementById("delete-case");
  const puzzleInput = document.getElementById("case-puzzle-code");
  const victimInput = document.getElementById("case-victim");
  const sceneInput = document.getElementById("case-scene");
  const peculiarInput = document.getElementById("case-peculiar");
  const causeInput = document.getElementById("case-cause");
  const timeFromInput = document.getElementById("case-time-from");
  const timeToInput = document.getElementById("case-time-to");

  async function loadCases() {
    const res = await fetch(API_URL);
    const cases = await res.json();

    casesSelect.innerHTML = `<option value="">Crear nuevo caso</option>`;

    cases.forEach(c => {
      const option = document.createElement("option");
      option.value = c.id;
      option.textContent = `Caso #${c.id} - ${c.victim}`;
      casesSelect.appendChild(option);
    });
  }

  function clearForm() {
    puzzleInput.value = "";
    victimInput.value = "";
    sceneInput.value = "";
    peculiarInput.value = "";
    causeInput.value = "";
    timeFromInput.value = "";
    timeToInput.value = "";

    casesSelect.value = "";
  }

  casesSelect.addEventListener("change", async () => {
    const caseId = casesSelect.value;

    if (!caseId) {
      currentCaseId = null;
      clearForm();
      return;
    }

    const res = await fetch(`${API_URL}/${caseId}`);
    const c = await res.json();

    currentCaseId = c.id;

    puzzleInput.value = c.puzzle_code;
    victimInput.value = c.victim;
    sceneInput.value = c.scene;
    peculiarInput.value = c.peculiar_element;
    causeInput.value = c.cause_of_death;
    timeFromInput.value = c.time_of_death_from;
    timeToInput.value = c.time_of_death_to;
  });

  btnSave.addEventListener("click", async (e) => {
    e.preventDefault();

    const data = {
      level_id: levelId, // Usa la variable local
      puzzle_code: puzzleInput.value,
      victim: victimInput.value,
      scene: sceneInput.value,
      peculiar_element: peculiarInput.value,
      cause_of_death: causeInput.value,
      time_of_death_from: timeFromInput.value,
      time_of_death_to: timeToInput.value
    };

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

      alert(
        currentCaseId
          ? "Caso actualizado correctamente"
          : "Caso creado correctamente"
      );

      loadCases();
    } catch {
      alert ("Error al guardar el caso");
    }});

  btnDelete.addEventListener("click", async () => {
    if (!currentCaseId) {
      alert("Selecciona el caso a borrar");
      return;
    }

    if (!confirm("Seguro queres borrar este caso?")) return;

    try {
      const res = await fetch(`${API_URL}/${currentCaseId}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error();

      alert ("Caso borrado exitosamente");
    
      currentCaseId = null;
      clearForm();
      loadCases();
    } catch {
      alert("Error al borrar el caso");
      }
  });

  loadCases();

})(); // <--- FIN DE LA CÁPSULA