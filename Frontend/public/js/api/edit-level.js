import CONFIG from '../config.js';
const urlParams = new URLSearchParams(window.location.search);
const levelId = urlParams.get('id') || 1; 
// const levelsBackendURL = `${CONFIG.API_URL}/api/levels`;


async function cargarDatosDelNivel() {
    try {
        const response = await fetch(`${levelsBackendURL}/${levelId}`);
        if (response.ok) {
            const nivel = await response.json();
            
            
            document.getElementById('title').value = nivel.title || '';
            document.getElementById('numbers').value = nivel.numbers || 0;
            document.getElementById('sinopsis').value = nivel.sinopsis || '';
            document.getElementById('image_url').value = nivel.image_url || '';
            document.getElementById('level_status').value = nivel.level_status || 'activo';
        }
    } catch (error) {
        console.error('Error al obtener datos del nivel:', error);
    }
}


document.addEventListener('DOMContentLoaded', cargarDatosDelNivel);


document.getElementById('btn-guardar-nivel').addEventListener('click', async () => {
    const nuevoNivel = {
        title: document.getElementById('title').value,
        numbers: parseInt(document.getElementById('numbers').value),
        sinopsis: document.getElementById('sinopsis').value,
        image_url: document.getElementById('image_url').value,
        level_status: document.getElementById('level_status').value
    };

    try {
        const response = await fetch(`${levelsBackendURL}/${levelId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoNivel)
        });

        if (response.ok) {
            alert('¡Nivel actualizado!');
            
            window.location.href = 'levels-panel.html';
        } else {
            alert('Error al actualizar');
        }
    } catch (error) {
        console.error('Error:', error);
    }
});

window.cargarDatosDelNivel = cargarDatosDelNivel;