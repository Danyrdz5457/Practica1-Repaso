// Importa la configuración de la conexión a la base de datos
const conexion = require("../config/db");

const Actividad = {
  // Obtiene todas las actividades ordenadas por ID descendente
  async getAll() {
    const resultado = await conexion.query("SELECT * FROM actividades ORDER BY id DESC");
    return resultado[0];
  },
  
  // Inserta una nueva actividad en la base de datos con estado inicial "Pendiente"
  async create(nombre, materia, prioridad) {
    await conexion.query(
      "INSERT INTO actividades (nombre, materia, prioridad, estado) VALUES (?, ?, ?, ?)",
      [nombre, materia, prioridad, "Pendiente"]
    );
  },
  
  // Actualiza el estado de una actividad específica
  async updateEstado(estado, id) {
    await conexion.query("UPDATE actividades SET estado = ? WHERE id = ?", [estado, id]);
  },
  
  // Elimina una actividad por su ID
  async delete(id) {
    await conexion.query("DELETE FROM actividades WHERE id = ?", [id]);
  }
};

module.exports = Actividad;
