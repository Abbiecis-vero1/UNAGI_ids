import CONFIG from '../config.js';

const levelsBackendURL = `${CONFIG.API_URL}/levels`;

const btnGuardar = document.getElementById('btn-guardar-nivel');

if (btnGuardar) {
    btnGuardar.addEventListener('click', async (e) => {
        e.preventDefault();

        const nuevoNivel = {
            title: document.getElementById('title').value,
            numbers: parseInt(document.getElementById('numbers').value) || 0,
            sinopsis: document.getElementById('sinopsis').value,
            image_url: document.getElementById('image_url').value,
            level_status: document.getElementById('level_status').value
        };

        if (!nuevoNivel.title) {
            alert("Por favor, ingresa al menos el título del nivel.");
            return;
        }

        try {
            const response = await fetch(levelsBackendURL, {
                method: 'POST', 
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(nuevoNivel)
            });

            if (response.ok) {
                alert('¡Nivel de la Academia creado con éxito!');
                window.location.href = 'levels-panel.html';
            } else {
                const errorData = await response.json();
                alert('Error al crear: ' + (errorData.error || 'Verifica los datos'));
            }
        } catch (error) {
            console.error('Error en la comunicación:', error);
            alert('No se pudo conectar con el servidor.');
        }
    });
}