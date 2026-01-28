
// Variables
let nivelActual = 0;
const totalNiveles = 3;

// mover el carrusel
function moverCarrusel(direccion) {
    const carrusel = document.getElementById('carrusel');
    const niveles = carrusel.querySelectorAll('.nivel');
    
    // Cambiar nivel
    nivelActual += direccion;
    
    if (nivelActual < 0) nivelActual = totalNiveles - 1;
    if (nivelActual >= totalNiveles) nivelActual = 0;
    
    if (niveles[nivelActual]) {
        niveles[nivelActual].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }
    
    // Actualizar indicadores
    actualizarIndicadores();
}

// Ir directamente a un nivel
function irANivel(nivel) {
    nivelActual = nivel;
    const carrusel = document.getElementById('carrusel');
    const niveles = carrusel.querySelectorAll('.nivel');
    
    if (niveles[nivelActual]) {
        niveles[nivelActual].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }
    
    actualizarIndicadores();
}

// Actualizar indicadores
function actualizarIndicadores() {
    document.querySelectorAll('.indicador').forEach((indicador, index) => {
        indicador.classList.toggle('activo', index === nivelActual);
    });
}

// Jugar nivel
function jugarNivel(nivel) {
    alert(`¡Iniciando Nivel ${nivel}! ¡Prepárate para la aventura!`);
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    const carrusel = document.getElementById('carrusel');
    
    // scroll horizontal
    carrusel.style.overflowX = 'auto';
    carrusel.style.transform = 'none';
    
    // Actualizar indicadores
    actualizarIndicadores();
    
    // Detectar scroll para actualizar automaticamente
    carrusel.addEventListener('scroll', function() {
        const niveles = this.querySelectorAll('.nivel');
        const scrollLeft = this.scrollLeft;
        
        niveles.forEach((nivel, index) => {
            const nivelLeft = nivel.offsetLeft - this.offsetLeft;
            const nivelWidth = nivel.offsetWidth;
            
            // Si el nivel está mayormente visible
            if (scrollLeft >= nivelLeft - nivelWidth/2 && 
                scrollLeft < nivelLeft + nivelWidth/2) {
                if (nivelActual !== index) {
                    nivelActual = index;
                    actualizarIndicadores();
                }
            }
        });
    });
});
