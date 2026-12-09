import { describirClima, formatearHora, formatearTemperatura, desdeCelsius } from "./utils.js";

/* Getters */
const mensaje = document.getElementById("mensaje");
const resultados = document.getElementById("resultados_busqueda");
const listaResultados = document.getElementById("lista_resultados");
const tarjetaClima = document.getElementById("clima_actual");
const listaHistorial = document.getElementById("lista-historial");
const botonesUnidad = document.querySelectorAll("[data-unid]");
const botonBuscar = document.getElementById("buscar_ciudad");
/* Mensajes */
export function mostrarMensaje(texto, esError = false) {
  mensaje.textContent = texto;
  mensaje.classList.toggle("error", esError);
  mensaje.hidden = false;
}

export function ocultarMensaje() {
  mensaje.hidden = true;
}

/* Tarjeta del clima */
export function mostrarClima(ciudad, clima, unidad) {
  document.getElementById("nombre_ciduad").textContent = ciudad.name;

  document.getElementById("regiong").textContent = ciudad.admin1
    ? `${ciudad.admin1}, ${ciudad.country}`
    : ciudad.country;

  document.getElementById("temperatura").textContent =
    formatearTemperatura(clima.temperature_2m, unidad);

  document.getElementById("condicion").textContent =
    describirClima(clima.weather_code);

  document.getElementById("viento").textContent = `${clima.wind_speed_10m} km/h`;

  document.getElementById("hora").textContent = formatearHora(clima.time);

  tarjetaClima.hidden = false;
}

/* Lista de resultados */
export function mostrarResultados(ciudades, alElegir) {
  listaResultados.innerHTML = "";

  ciudades.forEach((ciudad) => {
    const li = document.createElement("li");
    li.textContent = `${ciudad.name}, ${ciudad.admin1 || ""} ${ciudad.country}`;
    li.addEventListener("click", () => alElegir(ciudad));
    listaResultados.appendChild(li);
  });

  resultados.hidden = false;
}

export function ocultarResultados() {
  resultados.hidden = true;
}

/* Recorre los botones y marca como activo el de la unidad elegida */
export function marcarUnidadActiva(unidad) {
  botonesUnidad.forEach((boton) => {
    boton.classList.toggle("activo", boton.dataset.unid === unidad);
  });
}

/* Historial */
export function mostrarHistorial(historial, unidad, alElegir, alEliminar) {
  listaHistorial.innerHTML = "";

  historial.forEach((ciudad) => {
    const li = document.createElement("li");

    const nombre = document.createElement("span");
    nombre.textContent = ciudad.name;

    const temp = document.createElement("span");
    temp.textContent = formatearTemperatura(desdeCelsius(ciudad.temperatura, unidad), unidad);

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("boton-eliminar");

    botonEliminar.addEventListener("click", (evento) => {
      evento.stopPropagation();
      alEliminar(ciudad);
    });

    li.appendChild(nombre);
    li.appendChild(temp);
    li.appendChild(botonEliminar);
    li.addEventListener("click", () => alElegir(ciudad));

    listaHistorial.appendChild(li);
  });
}

export function bloquearBusqueda(bloquear) {
  botonBuscar.disabled = bloquear;
}