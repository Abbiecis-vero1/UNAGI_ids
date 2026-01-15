const btnGuardar = document.getElementById('btn-guardar-nivel');
const levelsBackendURL = 'http://localhost:3000/api/levels';

btnGuardar.addEventListener('click', async () => {

    // Capturamos los valores del formulario
    const nuevoNivel = {
        title: document.getElementById('title').value,
        numbers: parseInt(document.getElementById('numbers').value),
        sinopsis: document.getElementById('sinopsis').value,
        image_url: document.getElementById('image_url').value,
        level_status: document.getElementById('level_status').value
    };

    try {
        const response = await fetch(levelsBackendURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuevoNivel)
        });

        if (response.ok) {
            alert('¡Nivel creado con éxito!');
            window.location.href = 'niveles.html'; // Redirige al carrusel para ver el cambio
        } else {
            const errorData = await response.json();
            alert('Error: ' + (errorData.error || 'No se pudo crear el nivel'));
        }
    } catch (error) {
        console.error('Error en la comunicación con el servidor:', error);
        alert('Hubo un problema al conectar con el backend.');
    }
});