console.log("main.js cargado");


import { buscarCiudades, obtenerClima } from "./api.js";
import { mostrarMensaje, ocultarMensaje,mostrarClima,mostrarResultados,ocultarResultados,marcarUnidadActiva,mostrarHistorial,} from "./ui.js";
import { obtenerHistorial, guardarEnHistorial, ordenarHistorial } from "./services.js";

/* Getters */
const formulario = document.getElementById("barra-busqueda");
const inputCiudad = document.getElementById("insertar-cuidad");
const selectOrden = document.getElementById("ordenar-historial");
const botonesUnidad = document.querySelectorAll("[data-unid]");

/* Inicial */

let unidadActual = "celsius";
let ciudadActual = null;

/*Consultar clima de una ciudad */
async function consultarClima(ciudad) {
  ocultarResultados();
  mostrarMensaje("Cargando clima...");

  try {
    const clima = await obtenerClima(ciudad.latitude, ciudad.longitude, unidadActual);

    mostrarClima(ciudad, clima, unidadActual);
    guardarEnHistorial(ciudad, clima.temperature_2m, unidadActual);
    actualizarHistorial();

    ciudadActual = ciudad;
    ocultarMensaje();
  } catch (error) {
    mostrarMensaje("No se pudo obtener el clima. Revisa tu conexión.", true);
  }
}

/* Crea el historial*/
function actualizarHistorial() {
  const criterio = selectOrden.value;
  const ordenado = ordenarHistorial(obtenerHistorial(), criterio);
  mostrarHistorial(ordenado, unidadActual, consultarClima);
}

/*Buscar la ciudad*/

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nombre = inputCiudad.value.trim();

  if (nombre === "") {
    mostrarMensaje("Escribe el nombre de una ciudad.", true);
    return;
  }

  mostrarMensaje("Buscando...");

  try {
    const ciudades = await buscarCiudades(nombre);

    if (ciudades.length === 0) {
      ocultarResultados();
      mostrarMensaje("No se encontró ninguna ciudad con ese nombre.", true);
    } else if (ciudades.length === 1) {
      consultarClima(ciudades[0]);
    } else {
      ocultarMensaje();
      mostrarResultados(ciudades, consultarClima);
    }
  } catch (error) {
    mostrarMensaje("No se pudo buscar la ciudad. Revisa tu conexión.", true);
  }
});


/* Cambia la unidad de medidad e temperatura*/
botonesUnidad.forEach((boton) => {
  boton.addEventListener("click", () => {
    unidadActual = boton.dataset.unid;
    marcarUnidadActiva(unidadActual);
    actualizarHistorial();

    if (ciudadActual) {
      consultarClima(ciudadActual);
    }
  });
});


/* Oredenar el historial */
selectOrden.addEventListener("change", actualizarHistorial);


/*Estado inicial al abrir la pagina */
marcarUnidadActiva(unidadActual);
actualizarHistorial();