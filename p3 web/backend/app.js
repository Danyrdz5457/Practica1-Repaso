// Importa el framework Express para la creación del servidor
const express = require("express");
// Importa el módulo path para el manejo de rutas de archivos
const path = require("path");
// Importa la configuración de la conexión a la base de datos
const conexion = require("./config/db");
// Importa las rutas destinadas a las actividades
const actividadesRoutes = require("./routes/actividadRoutes");

// Inicializa la aplicación de Express
const app = express();
// Define el puerto en el que se ejecutará el servidor
const PUERTO = 3000;

// Middleware para procesar datos en formato JSON en las peticiones
app.use(express.json());
// Configura el servidor para servir archivos estáticos desde la carpeta "frontend"
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Registra las rutas de las actividades en la aplicación
app.use(actividadesRoutes);

// Prueba la conexion a MySQL (await solo puede usarse dentro de una funcion async)
async function probarConexion() {
    try {
        await conexion.query("SELECT 1");
        console.log("Conectado a MySQL");
    } catch (error) {
        console.log("No se pudo conectar a MySQL. Revisa que MySQL este encendido en XAMPP y que el nombre de la base sea correcto");
        console.log(error.message);
    }
}

// Inicia el servidor, muestra la direccion y prueba la base de datos
app.listen(PUERTO, () => {
    console.log("Servidor listo en http://localhost:" + PUERTO);
    probarConexion();
});
