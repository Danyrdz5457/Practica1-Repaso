const express = require("express");
const router = express.Router();
// Importa el controlador de actividades
const actividadController = require("../controllers/actividadController");

// Define las rutas para las operaciones CRUD de actividades

// Obtiene todas las actividades
router.get("/api/actividades", actividadController.getAll);

// Crea una nueva actividad
router.post("/api/actividades", actividadController.create);

// Actualiza el estado de una actividad específica
router.put("/api/actividades/:id/estado", actividadController.updateEstado);

// Elimina una actividad
router.delete("/api/actividades/:id", actividadController.delete);

module.exports = router;
