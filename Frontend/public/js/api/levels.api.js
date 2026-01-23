var levelsBackendURL = 'http://localhost:3000/api/levels';
let nivelActual = 0;

async function mostrarNiveles() {
    try {
        const response = await fetch(levelsBackendURL);
        const data = await response.json();

        console.log("Respuesta API niveles:", data);

        const niveles = Array.isArray(data) ? data : (data.data || data.levels || []);

        if (!Array.isArray(niveles) || niveles.length === 0) {
            console.error("La API no devolvió niveles válidos:", data);
            return;
        } // <--- AQUÍ FALTABA ESTA LLAVE QUE ROMPÍA TODO

        const carrusel = document.getElementById("carrusel");
        const indicadoresContainer = document.querySelector(".indicadores");
        
        if (!carrusel || !indicadoresContainer) return;

        carrusel.innerHTML = ""; 
        indicadoresContainer.innerHTML = "";

        niveles.forEach((level, index) => {
            const nivelDiv = document.createElement("div");
            nivelDiv.className = "nivel";
            
            let urlFinal = level.image_url || 'img/default.png';
            // Ajuste de ruta para que encuentre las imágenes desde la carpeta /pages/
            if (!urlFinal.startsWith('http') && !urlFinal.startsWith('..')) {
                urlFinal = '../' + urlFinal;
            }

            nivelDiv.style.backgroundImage = `url('${urlFinal}')`;

            const contentDiv = document.createElement("div");
            contentDiv.className = "nivel-content";
            contentDiv.innerHTML = `
                <h3 class="nivel-titulo">${level.title}</h3>
                <p class="nivel-descripcion">${level.sinopsis}</p>
                <div class="jugar-btn-container">
                    <a class="fas fa-play jugar-btn" href="./juego.html?id=${level.id}"> JUGAR</a>
                </div>
            `;

            nivelDiv.appendChild(contentDiv);
            carrusel.appendChild(nivelDiv);

            // Crear indicadores (los puntitos)
            const indicador = document.createElement("span");
            indicador.className = `indicador ${index === 0 ? 'activo' : ''}`;
            indicador.onclick = () => window.irANivel(index); 
            indicadoresContainer.appendChild(indicador);
        });

        inicializarComportamientoCarrusel();
        
    } catch (error) {
        console.error("Error al cargar niveles:", error);
    }
}

// --- FUNCIONES GLOBALES (Para que funcionen los botones del HTML) ---

window.moverCarrusel = function(direccion) {
    const niveles = document.querySelectorAll('.nivel');
    if (niveles.length === 0) return;

    nivelActual += direccion;
    if (nivelActual < 0) nivelActual = niveles.length - 1;
    if (nivelActual >= niveles.length) nivelActual = 0;

    window.irANivel(nivelActual);
}

window.irANivel = function(index) {
    nivelActual = index;
    const niveles = document.querySelectorAll('.nivel');
    if (niveles[nivelActual]) {
        niveles[nivelActual].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }
    actualizarIndicadores();
}

function actualizarIndicadores() {
    const indicadores = document.querySelectorAll('.indicador');
    indicadores.forEach((ind, index) => {
        if (index === nivelActual) {
            ind.classList.add('activo');
        } else {
            ind.classList.remove('activo');
        }
    });
}

function inicializarComportamientoCarrusel() {
    const carrusel = document.getElementById('carrusel');
    if (!carrusel) return;
    
    carrusel.style.overflowX = 'auto';
    carrusel.addEventListener('scroll', () => {
        const niveles = document.querySelectorAll('.nivel');
        niveles.forEach((nivel, index) => {
            const rect = nivel.getBoundingClientRect();
            // Si el nivel está centrado en la pantalla
            if (rect.left >= 0 && rect.left < window.innerWidth / 2) {
                nivelActual = index;
                actualizarIndicadores();
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", mostrarNiveles);
