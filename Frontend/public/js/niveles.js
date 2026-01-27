let nivelActual = 0;
const totalNiveles = 4; 

function moverCarrusel(direccion) {
    const carrusel = document.getElementById('carrusel');
    const niveles = carrusel.querySelectorAll('.nivel');
    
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
    actualizarIndicadores();
}

function irANivel(nivel) {
    nivelActual = nivel;
    const carrusel = document.getElementById('carrusel');
    const niveles = carrusel.querySelectorAll('.nivel');
    if (niveles[nivelActual]) {
        niveles[nivelActual].scrollIntoView({ behavior: 'smooth', inline: 'center' });
    }
    actualizarIndicadores();
}

function actualizarIndicadores() {
    document.querySelectorAll('.indicador').forEach((ind, i) => {
        ind.classList.toggle('activo', i === nivelActual);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    actualizarIndicadores();
});