// Importa el modelo de Actividad para interactuar con la base de datos
const Actividad = require("../models/actividadModel");

// Listas de valores permitidos para validaciones
const prioridadesValidas = ["Alta", "Media", "Baja"];
const estadosValidos = ["Pendiente", "En proceso", "Completada"];

const actividadController = {
  // Obtiene todas las actividades
  async getAll(req, res) {
    try {
      const actividades = await Actividad.getAll();
      res.json(actividades);
    } catch (error) {
      console.log(error);
      res.status(500).json({ mensaje: "Error con la base de datos" });
    }
  },
  
  // Crea una nueva actividad
  async create(req, res) {
    let nombre = req.body.nombre;
    let materia = req.body.materia;
    const prioridad = req.body.prioridad;

    // Validación de campos obligatorios
    if (!nombre || !materia || !prioridad) {
      return res.status(400).json({ mensaje: "Faltan campos por llenar" });
    }
    
    // Limpieza de espacios en blanco
    nombre = nombre.trim();
    materia = materia.trim();
    if (nombre === "" || materia === "") {
      return res.status(400).json({ mensaje: "Faltan campos por llenar" });
    }
    
    // Validación de la prioridad
    if (!prioridadesValidas.includes(prioridad)) {
      return res.status(400).json({ mensaje: "La prioridad no es correcta" });
    }

    try {
      await Actividad.create(nombre, materia, prioridad);
      res.json({ mensaje: "Actividad registrada" });
    } catch (error) {
      console.log(error);
      res.status(500).json({ mensaje: "Error con la base de datos" });
    }
  },

  // Actualiza el estado de una actividad existente
  async updateEstado(req, res) {
    const id = req.params.id;
    const estado = req.body.estado;

    // Validación del estado
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({ mensaje: "El estado no es correcto" });
    }

    try {
      await Actividad.updateEstado(estado, id);
      res.json({ mensaje: "Estado actualizado" });
    } catch (error) {
      console.log(error);
      res.status(500).json({ mensaje: "Error con la base de datos" });
    }
  },

  // Elimina una actividad
  async delete(req, res) {
    const id = req.params.id;
    try {
      await Actividad.delete(id);
      res.json({ mensaje: "Actividad eliminada" });
    } catch (error) {
      console.log(error);
      res.status(500).json({ mensaje: "Error con la base de datos" });
    }
  }
};

module.exports = actividadController;
