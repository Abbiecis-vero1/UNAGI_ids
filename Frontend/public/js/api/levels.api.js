const levelsBackendURL = 'http://localhost:3000/api/levels';

async function mostrarNiveles() {
    try {
        const response = await fetch(levelsBackendURL);
        const data = await response.json();
        const carrusel = document.getElementById("carrusel");
        
        carrusel.innerHTML = ""; 

        data.forEach(level => {
            
            const nivelDiv = document.createElement("div");
            nivelDiv.className = "nivel";
            
            const contentDiv = document.createElement("div");
            contentDiv.className = "nivel-content";

            const titulo = document.createElement("h3");
            titulo.className = "nivel-titulo";
            titulo.innerHTML = level.title;


        });
        
        console.log(data);
    } catch (error) {
        console.error("Error al cargar niveles:", error);
    }
}