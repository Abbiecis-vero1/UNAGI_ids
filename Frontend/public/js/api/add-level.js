// 1. URL de la API (la misma que usaste antes)
const levelsBackendURL = 'http://localhost:3000/api/levels';

// 2. Escuchar el click del botón
const btnGuardar = document.getElementById('btn-guardar-nivel');

btnGuardar.addEventListener('click', async (e) => {
    e.preventDefault(); // Evita que la página se recargue si usas un <form>

    // 3. Capturamos los valores que el usuario escribió en el formulario vacío
    const nuevoNivel = {
        title: document.getElementById('title').value,
        numbers: parseInt(document.getElementById('numbers').value) || 0,
        sinopsis: document.getElementById('sinopsis').value,
        image_url: document.getElementById('image_url').value,
        level_status: document.getElementById('level_status').value
    };

    // Validación básica: que el título no esté vacío
    if (!nuevoNivel.title) {
        alert("Por favor, ingresa al menos el título del nivel.");
        return;
    }

    try {
        // 4. Enviamos la petición POST al backend
        const response = await fetch(levelsBackendURL, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuevoNivel)
        });

        if (response.ok) {
            alert('¡Nivel de la Academia creado con éxito!');
            window.location.href = '../niveles.html'; // Regresamos al listado
        } else {
            const errorData = await response.json();
            alert('Error al crear: ' + (errorData.error || 'Verifica los datos'));
        }
    } catch (error) {
        console.error('Error en la comunicación:', error);
        alert('No se pudo conectar con el servidor.');
    }
});

