let nivelActual = 0;
const totalNiveles = 3;

function moverCarrusel(direccion) {
    nivelActual += direccion;
    
    // Verificar límites
    if (nivelActual < 0) {
        nivelActual = totalNiveles - 1;
    } else if (nivelActual >= totalNiveles) {
        nivelActual = 0;
    }
    
    actualizarCarrusel();
}

function irANivel(nivel) {
    nivelActual = nivel;
    actualizarCarrusel();
}

function actualizarCarrusel() {
    const carrusel = document.getElementById('carrusel');
    const desplazamiento = nivelActual * 320; // 300px + 20px gap
    carrusel.style.transform = `translateX(-${desplazamiento}px)`;
    
    // Actualizar indicadores
    const indicadores = document.querySelectorAll('.indicador');
    indicadores.forEach((indicador, index) => {
        if (index === nivelActual) {
            indicador.classList.add('activo');
        } else {
            indicador.classList.remove('activo');
        }
    });
}

function jugarNivel(nivel) {
    alert(`¡Iniciando Nivel ${nivel}! ¡Prepárate para la aventura!`);
}

// Inicializar el carrusel
document.addEventListener('DOMContentLoaded', function() {
    actualizarCarrusel();
})