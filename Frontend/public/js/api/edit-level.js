const urlParams = new URLSearchParams(window.location.search);
const levelId = urlParams.get('id') || 1; 
const levelsBackendURL = 'http://localhost:3000/api/levels';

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
            window.location.href = '../niveles.html';
        } else {
            alert('Error al actualizar');
        }
    } catch (error) {
        console.error('Error:', error);
    }
});
