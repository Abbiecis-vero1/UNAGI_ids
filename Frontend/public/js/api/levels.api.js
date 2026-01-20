const levelsBackendURL = 'http://localhost:3000/api/levels';
let nivelActual = 0; // Necesitamos esta variable para que las flechas funcionen

async function mostrarNiveles() {
    try {
        const response = await fetch(levelsBackendURL);
        const data = await response.json();
        const carrusel = document.getElementById("carrusel");
        const indicadoresContainer = document.querySelector(".indicadores");
        
        carrusel.innerHTML = ""; 
        indicadoresContainer.innerHTML = "";

        data.forEach((level, index) => {
            const nivelDiv = document.createElement("div");
            nivelDiv.className = "nivel";
            
            // CORRECCIÓN: Verificamos que image_url no sea null antes de usar replace
            const urlImagen = level.image_url ? level.image_url.replace('../', '/') : '/img/default.png';
            nivelDiv.style.backgroundImage = `url('..${urlImagen}')`;

            const contentDiv = document.createElement("div");
            contentDiv.className = "nivel-content";
            contentDiv.innerHTML = `
                <h3 class="nivel-titulo">${level.title}</h3>
                <p class="nivel-descripcion">${level.sinopsis}</p>
                <div class="jugar-btn-container">
                    <a class="fas fa-play jugar-btn" href="./juego.html?id=${level.id}">JUGAR</a>
                </div>
            `;

            nivelDiv.appendChild(contentDiv);
            carrusel.appendChild(nivelDiv);

            // Crear los indicadores (puntitos)
            const indicador = document.createElement("span");
            indicador.className = `indicador ${index === 0 ? 'activo' : ''}`;
            indicador.onclick = () => irANivel(index); 
            indicadoresContainer.appendChild(indicador);
        });

        inicializarComportamientoCarrusel();
        
    } catch (error) {
        console.error("Error al cargar niveles:", error);
    }
}

// --- FUNCIONES QUE ANTES ESTABAN EN NIVELES.JS ---

window.moverCarrusel = function(direccion) {
    const niveles = document.querySelectorAll('.nivel');
    const total = niveles.length;
    if (total === 0) return;

    nivelActual += direccion;
    if (nivelActual < 0) nivelActual = total - 1;
    if (nivelActual >= total) nivelActual = 0;

    irANivel(nivelActual);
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
    document.querySelectorAll('.indicador').forEach((ind, i) => {
        ind.classList.toggle('activo', i === nivelActual);
    });
}

function inicializarComportamientoCarrusel() {
    const carrusel = document.getElementById('carrusel');
    carrusel.style.overflowX = 'auto';
    carrusel.addEventListener('scroll', () => {
        const niveles = document.querySelectorAll('.nivel');
        niveles.forEach((nivel, index) => {
            const rect = nivel.getBoundingClientRect();
            if (rect.left >= 0 && rect.left < window.innerWidth / 2) {
                nivelActual = index;
                actualizarIndicadores();
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", mostrarNiveles);
