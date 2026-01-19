const API_URL = "http://localhost:3000/cases";
const levelId = 1; 

const btnSave = document.getElementById("save-case");

btnSave.addEventListener("click", async (e) => {
  e.preventDefault();

  const data = {
    level_id: levelId,
    puzzle_code: document.getElementById("case-puzzle-code").value,
    victim: document.getElementById("case-victim").value,
    scene: document.getElementById("case-scene").value,
    peculiar_element: document.getElementById("case-peculiar").value,
    cause_of_death: document.getElementById("case-cause").value,
    time_of_death_from: document.getElementById("case-time-from").value,
    time_of_death_to: document.getElementById("case-time-to").value
  };

    try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!res.ok) throw new Error();

    alert("Caso guardado correctamente");
  } catch {
    alert("Error al guardar el caso");
  }
});