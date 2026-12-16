// Aqui guardamos las partes de la pagina que vamos a usar
var textoMensaje = document.getElementById("mensaje");
var cuerpoTabla = document.getElementById("cuerpoTabla");


// Muestra un mensaje arriba de la tabla
// tipo puede ser "error" (rojo) o "ok" (verde)
function mostrarMensaje(texto, tipo) {
  textoMensaje.textContent = texto;
  textoMensaje.className = tipo;
}


// Crea una celda de la tabla con un texto
function crearCelda(texto) {
  var celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}


// Crea una fila completa de la tabla para una actividad
function crearFila(actividad) {
  var fila = document.createElement("tr");

  fila.appendChild(crearCelda(actividad.nombre));
  fila.appendChild(crearCelda(actividad.materia));

  // La prioridad lleva una clase para que se pinte de color
  var celdaPrioridad = crearCelda(actividad.prioridad);
  celdaPrioridad.className = "prioridad-" + actividad.prioridad;
  fila.appendChild(celdaPrioridad);

  // Celda del estado: es una lista para poder cambiarlo
  var celdaEstado = document.createElement("td");
  var listaEstado = document.createElement("select");
  var estados = ["Pendiente", "En proceso", "Completada"];

  for (var i = 0; i < estados.length; i++) {
    var opcion = document.createElement("option");
    opcion.value = estados[i];
    opcion.textContent = estados[i];
    listaEstado.appendChild(opcion);
  }
  // Dejamos seleccionado el estado que ya tiene la actividad
  listaEstado.value = actividad.estado;

  // Cuando la persona elige otro estado, se guarda el cambio
  listaEstado.addEventListener("change", function () {
    cambiarEstado(actividad.id, listaEstado.value);
  });
  celdaEstado.appendChild(listaEstado);
  fila.appendChild(celdaEstado);

  // Celda con el boton de eliminar
  var celdaBoton = document.createElement("td");
  var botonEliminar = document.createElement("button");
  botonEliminar.textContent = "Eliminar";
  botonEliminar.className = "btn-eliminar";
  botonEliminar.addEventListener("click", function () {
    eliminarActividad(actividad.id);
  });
  celdaBoton.appendChild(botonEliminar);
  fila.appendChild(celdaBoton);

  return fila;
}


// CONSULTAR: pide las actividades al servidor y llena la tabla
// Se vuelve a usar despues de cada cambio, asi la tabla se actualiza sola
async function cargarActividades() {
  try {
    var respuesta = await fetch("/api/actividades");
    var lista = await respuesta.json();

    // Primero vaciamos la tabla
    cuerpoTabla.innerHTML = "";

    // Si no hay actividades, avisamos
    if (lista.length === 0) {
      var filaVacia = document.createElement("tr");
      var celdaVacia = crearCelda("Todavia no hay actividades. Agrega una en Registro");
      celdaVacia.colSpan = 5;
      filaVacia.appendChild(celdaVacia);
      cuerpoTabla.appendChild(filaVacia);
      return;
    }

    // Si hay actividades, agregamos una fila por cada una
    for (var i = 0; i < lista.length; i++) {
      cuerpoTabla.appendChild(crearFila(lista[i]));
    }
  } catch (error) {
    mostrarMensaje("No se pudo conectar con el servidor", "error");
  }
}


// MODIFICAR: guarda el nuevo estado de una actividad
async function cambiarEstado(id, nuevoEstado) {
  try {
    await fetch("/api/actividades/" + id + "/estado", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado: nuevoEstado })
    });
    mostrarMensaje("Estado actualizado", "ok");
    cargarActividades();
  } catch (error) {
    mostrarMensaje("No se pudo conectar con el servidor", "error");
  }
}


// ELIMINAR: pregunta si esta seguro y luego borra la actividad
async function eliminarActividad(id) {
  var seguro = confirm("Seguro que quieres eliminar esta actividad?");

  // Si dijo que no, no hacemos nada
  if (seguro === false) {
    return;
  }

  try {
    await fetch("/api/actividades/" + id, { method: "DELETE" });
    mostrarMensaje("Actividad eliminada", "ok");
    cargarActividades();
  } catch (error) {
    mostrarMensaje("No se pudo conectar con el servidor", "error");
  }
}


// Al abrir la pagina, mostramos las actividades guardadas
cargarActividades();
