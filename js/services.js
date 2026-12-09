import { CLAVE_HISTORIAL, MAX_HISTORIAL } from "./config.js";
import { aCelsius } from "./utils.js";

/* Trae el localstorage*/
export function obtenerHistorial() {
  try {
    const historial = JSON.parse(localStorage.getItem(CLAVE_HISTORIAL));
    return Array.isArray(historial) ? historial.filter((item) => item && item.name) : [];
  } catch (error) {
    return [];
  }
}

/*Historial */
export function guardarEnHistorial(ciudad, temperatura, unidad) {
  const historial = obtenerHistorial().filter((item) => item.id !== ciudad.id);

  historial.unshift({
    id: ciudad.id,
    name: ciudad.name,
    admin1: ciudad.admin1,
    country: ciudad.country,
    latitude: ciudad.latitude,
    longitude: ciudad.longitude,
    temperatura: aCelsius(temperatura, unidad),
  });

  const recortado = historial.slice(0, MAX_HISTORIAL);
  localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(recortado));
}

/* Ordenar el historial (temperatura mas baja a mas alta y alfabeticamente */

export function ordenarHistorial(historial, criterio) {
  const copia = historial.slice();

  if (criterio === "temperatura") {
    copia.sort((a, b) => a.temperatura - b.temperatura);
  } else {
    copia.sort((a, b) => a.name.localeCompare(b.name, "es"));
  }

  return copia;
}

export function eliminarDeHistorial(id) {
  const historial = obtenerHistorial().filter((item) => item.id !== id);
  localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial));
}