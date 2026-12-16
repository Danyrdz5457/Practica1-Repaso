-- Este archivo es para MySQL (phpMyAdmin)

-- Creamos la base de datos si todavia no existe
CREATE DATABASE IF NOT EXISTS gestion_escolar;

-- Le decimos a MySQL que vamos a usar esa base de datos
USE gestion_escolar;

-- Creamos la tabla donde se guardan las actividades
CREATE TABLE IF NOT EXISTS actividades (
  -- id: numero que se pone solo (1, 2, 3...) para identificar cada actividad
  id INT AUTO_INCREMENT PRIMARY KEY,

  -- nombre de la actividad (no puede quedar vacio)
  nombre VARCHAR(100) NOT NULL,

  -- materia a la que pertenece la actividad (no puede quedar vacia)
  materia VARCHAR(100) NOT NULL,

  -- prioridad: Alta, Media o Baja
  prioridad VARCHAR(10) NOT NULL,

  -- estado: Pendiente, En proceso o Completada (si no se dice nada, empieza en Pendiente)
  estado VARCHAR(20) NOT NULL DEFAULT 'Pendiente'
);
