const API_URL = 'https://mi-api-hola-87yb.onrender.com/datos';

async function cargarDatos() {
    const display = document.getElementById('display');
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        display.innerText = data.texto;
    } catch (error) {
        display.innerText = "Error de conexión con el servidor";
        console.error(error);
    }
}

// Llamar a la función apenas cargue la página
cargarDatos();