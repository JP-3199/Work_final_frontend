const DESCRIPCIONES_CLIMA = {
  0: "Despejado",
  1: "Mayormente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna",
  55: "Llovizna intensa",
  61: "Lluvia ligera",
  63: "Lluvia",
  65: "Lluvia intensa",
  71: "Nieve ligera",
  73: "Nieve",
  75: "Nieve intensa",
  80: "Chubascos ligeros",
  81: "Chubascos",
  82: "Chubascos fuertes",
  95: "Tormenta",
  96: "Tormenta con granizo",
  99: "Tormenta con granizo fuerte",
};

export function describirClima(codigo){
  return DESCRIPCIONES_CLIMA[codigo] || "Desconocido";
}

/*Hora */

export function formatearHora(fechaHora){
    return fechaHora.split("T")[1]
}

/*Temperatura*/

export function formatearTemperatura(valor, unidad){
  const simbolo = unidad === "fahrenheit" ? "°F" : "°C"
   return `${Math.round(valor)}${simbolo}`
}

/* Guarda el locastorage el celcius*/

export function aCelsius (valor,unidad){

    return unidad === "fahrenheit" ? (valor - 32) * 5 / 9 : valor;
}


export function desdeCelsius (valor, unidad){
  return unidad === "fahrenheit" ? valor * 9 / 5 + 32 : valor;
}