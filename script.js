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

// Reemplaza esta URL por la que te dio Render para tu API
const miApiUrl = "https://mi-api-hola-87yb.onrender.com/datos";

// Función para ir a buscar los datos
async function traerDatosDeLaBase() {
    try {
        // 1. Pedir datos a la API
        const respuesta = await fetch(miApiUrl);
        
        // 2. Convertir la respuesta a un formato que JS entienda
        const datos = await respuesta.json();
        
        // 3. Poner el texto en el h2 con id "display"
        // (Asegúrate de que tu API envíe una propiedad llamada 'texto')
        document.getElementById("display").innerText = datos.texto;

    } catch (error) {
        console.error("Error al conectar:", error);
        document.getElementById("display").innerText = "Error de conexión";
    }
}

// Ejecutar la función apenas cargue la página
traerDatosDeLaBase();



// Esta función se ejecuta cada 3 segundos (3000 milisegundos)
setInterval(() => {
    obtenerDatos(); // Llama a la función que hace el fetch a tu API
}, 3000);