import { describirClima, formatearHora, formatearTemperatura } from "./utils.js";

/*getters*/
const mensaje = document.getElementById("mensaje");
const resultados = document.getElementById("resultados_busqueda");
const listaResultados = document.getElementById("lista_resultados");
const tarjetaClima = document.getElementById("clima_actual");
const botonesUnidad = document.getElementById("[data-unid]");

/*Mensajes*/

export function mostrasMensaje (texto, esErros =false){
  mensaje.textContent= texto
  mensaje.classList.toggle("error", esError);
  mensaje.hidden = false
}

export function ocultarMensaje{
    mensaje.hidden =    true;

}


/* Lista de resultados*/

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

/*Recorre los botones y los pone en estado activos*/
export function marcarUnidadActiva(unidad) {
  botonesUnidad.forEach((boton) => {
    boton.classList.toggle("activo", boton.dataset.unid === unidad);
  });
}