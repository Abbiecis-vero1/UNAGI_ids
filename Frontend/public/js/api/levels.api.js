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
            
            const rutaLimpia = level.image_url.replace('../', '/');
            nivelDiv.style.backgroundImage = `url('..${rutaLimpia}')`;

            const contentDiv = document.createElement("div");
            contentDiv.className = "nivel-content";

            const titulo = document.createElement("h3");
            titulo.className = "nivel-titulo";
            titulo.textContent = level.title;

            const descripcion = document.createElement("p");
            descripcion.className = "nivel-descripcion";
            descripcion.textContent = level.sinopsis;

            const btnContainer = document.createElement("div");
            btnContainer.className = "jugar-btn-container";
            btnContainer.innerHTML = `<a class="fas fa-play jugar-btn" href="./juego.html">JUGAR</a>`;

            contentDiv.appendChild(titulo);
            contentDiv.appendChild(descripcion);
            contentDiv.appendChild(btnContainer);
            nivelDiv.appendChild(contentDiv);
            carrusel.appendChild(nivelDiv);
        });
        
    } catch (error) {
        console.error("Error al cargar niveles:", error);
    }
}

document.addEventListener("DOMContentLoaded", mostrarNiveles);