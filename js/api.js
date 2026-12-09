import { URL_GEOCODING, URL_CLIMA, MAX_RESULTADOS } from "./config.js";


 /*Busca las ciudades y obtiene sus coordenadas */
export async function buscarCiudades(nombre) {
    const url= `${URL_GEOCODING}?name=${encodeURIComponent(nombre)}&count=${MAX_RESULTADOS}&language=es&format=json`;

    const respuesta= await fetch(url)

if (!respuesta.ok){
    throw new console.error("No se puede conectar con el serivicio de busqueda");
    
}
const datos = await respuesta.json();
return datos.results || [];

}


/*obtiene el clima actual de las coordenadas traidas*/

export async function obtenerClima(latitud, longitud, unidad) {
    const url= `${URL_CLIMA}?latitude=${latitud}&longitude=${longitud}&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=${unidad}&timezone=auto`;
    

    const respuesta = await fetch(url);


    if (!respuesta.ok){
    throw new console.error("No se puede obtener el clima actual");
    
}

const datos = await respuesta.json();
return datos.current || [];
}