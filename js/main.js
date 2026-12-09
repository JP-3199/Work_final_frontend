
import { buscarCiudades, obtenerClima } from "./api.js";
import { mostrarMensaje, ocultarMensaje, mostrarClima, mostrarResultados, ocultarResultados, marcarUnidadActiva, mostrarHistorial, bloquearBusqueda } from "./ui.js";
import { obtenerHistorial, guardarEnHistorial, ordenarHistorial, eliminarDeHistorial } from "./services.js";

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
  mostrarMensaje("Cargando información del clima...");
  bloquearBusqueda(true);

  try {
    const clima = await obtenerClima(ciudad.latitude, ciudad.longitude, unidadActual);

    mostrarClima(ciudad, clima, unidadActual);
    guardarEnHistorial(ciudad, clima.temperature_2m, unidadActual);
    actualizarHistorial();

    ciudadActual = ciudad;
    ocultarMensaje();
  } catch (error) {
    mostrarMensaje("No fue posible obtener el clima. Intenta de nuevo.", true);
  } finally {
    bloquearBusqueda(false);
  }
}
/* Crea el historial*/
function actualizarHistorial() {
  const criterio = selectOrden.value;
  const ordenado = ordenarHistorial(obtenerHistorial(), criterio);

  mostrarHistorial(ordenado, unidadActual, consultarClima, (ciudad) => {
    eliminarDeHistorial(ciudad.id);
    actualizarHistorial();
  });
}
/*Buscar la ciudad*/

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nombre = inputCiudad.value.trim();

  if (nombre.length < 2) {
    mostrarMensaje("Escribe al menos 2 caracteres.", true);
    return;
  }

  mostrarMensaje("Buscando...");
  bloquearBusqueda(true);

  try {
    const ciudades = await buscarCiudades(nombre);

    if (ciudades.length === 0) {
      ocultarResultados();
      mostrarMensaje("No se encontró ninguna ciudad con ese nombre.", true);
    } else if (ciudades.length === 1) {
      await consultarClima(ciudades[0]);
    } else {
      ocultarMensaje();
      mostrarResultados(ciudades, consultarClima);
    }
  } catch (error) {
    mostrarMensaje("No fue posible buscar la ciudad. Intenta de nuevo.", true);
  } finally {
    bloquearBusqueda(false);
  }
});

/* */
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