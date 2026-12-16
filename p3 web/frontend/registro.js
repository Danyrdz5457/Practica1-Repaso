// Aqui guardamos las partes de la pagina que vamos a usar
var inputNombre = document.getElementById("nombre");
var inputMateria = document.getElementById("materia");
var selectPrioridad = document.getElementById("prioridad");
var botonRegistrar = document.getElementById("btnRegistrar");
var textoMensaje = document.getElementById("mensaje");


// Muestra un mensaje debajo del formulario
// tipo puede ser "error" (rojo) o "ok" (verde)
function mostrarMensaje(texto, tipo) {
  textoMensaje.textContent = texto;
  textoMensaje.className = tipo;
}


// Deja el formulario vacio otra vez
function limpiarFormulario() {
  inputNombre.value = "";
  inputMateria.value = "";
  selectPrioridad.value = "";
}


// REGISTRAR: revisa los datos y los manda al servidor
async function registrarActividad() {
  var nombre = inputNombre.value.trim();
  var materia = inputMateria.value.trim();
  var prioridad = selectPrioridad.value;

  // Si falta algun campo, mostramos el aviso y paramos aqui
  if (nombre === "" || materia === "" || prioridad === "") {
    mostrarMensaje("Faltan campos por llenar", "error");
    return;
  }

  try {
    var respuesta = await fetch("/api/actividades", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: nombre,
        materia: materia,
        prioridad: prioridad
      })
    });
    var datos = await respuesta.json();

    // Si el servidor dice que algo esta mal, mostramos su mensaje
    if (respuesta.ok === false) {
      mostrarMensaje(datos.mensaje, "error");
      return;
    }

    // Todo salio bien: limpiamos el formulario y avisamos
    limpiarFormulario();
    mostrarMensaje("Actividad registrada. Puedes verla en Resumen", "ok");
  } catch (error) {
    mostrarMensaje("No se pudo conectar con el servidor", "error");
  }
}


// Cuando se da clic en Registrar, se ejecuta la funcion de registrar
botonRegistrar.addEventListener("click", registrarActividad);
