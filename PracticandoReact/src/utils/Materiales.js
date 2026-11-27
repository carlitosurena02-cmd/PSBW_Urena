/* Ejercicio 1: 
    En un archivo de funciones auxiliares,
        implementa y exporta:
        1. Una función declarada con function que reciba un material y devuelva un texto con su nombre y ubicación.
        2. Una función flecha con retorno implícito que indique si un material está disponible.
        3. Una función flecha con bloque y return explícito que normalice un texto: quitar espacios al principio y al final
        y convertirlo a minúsculas.
        Utiliza las tres funciones en la aplicación. No basta con declararlas sin usarlas.

*/

// Ejercicio 1: funciones auxiliares

// 1. Función declarada con function
export function describirMaterial(material) {
  return `${material.nombre} (${material.ubicacion})`;
}

// 2. Función flecha con retorno implícito
export const estaDisponible = (material) => !material.reservado;

// 3. Función flecha con bloque y return explícito
export const normalizarTexto = (texto) => {
  const limpio = texto.trim().toLowerCase();
  return limpio;
};