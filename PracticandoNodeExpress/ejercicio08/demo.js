// Ejercicio 8 - Script de demostracion

const path = require('node:path');
const { abrir, run, get, cerrar } = require('./db');
const {
  usarConexion, activarClavesForaneas, prepararBase, contarFilas, resumenConstelaciones
} = require('./estrellas');

const rutaBase = path.join(__dirname, 'estrellas.sqlite');

async function main() {
  console.log(`Base utilizada: ${rutaBase}`);
  const db = await abrir(rutaBase);
  usarConexion(db);
  try {
    // 1) Claves foraneas activas ANTES de insertar
    const estado = await activarClavesForaneas();
    console.log(`\nPRAGMA foreign_keys = ${estado} (1 significa activado)`);

    // 2) Preparacion dos veces: las cantidades no deben cambiar
    await prepararBase();
    console.log('\nCantidades despues de la 1a preparacion:', JSON.stringify(await contarFilas()));
    await prepararBase();
    console.log('Cantidades despues de la 2a preparacion:', JSON.stringify(await contarFilas()));

    // 3) Resumen completo (incluye la constelacion sin estrellas)
    console.log('\nResumen de constelaciones:');
    console.table(await resumenConstelaciones());

    // 4) Estrella que apunta a una constelacion que no existe
    console.log('\nIntento de insertar una estrella con constelacion_id = 999:');
    try {
      await run(db,
        'INSERT INTO estrellas (nombre, brillo_registrado, constelacion_id) VALUES (?, ?, ?)',
        ['Estrella Fantasma', 3, 999]);
      console.log('Se inserto (no deberia pasar)');
    } catch (err) {
      console.log(`Error capturado: ${err.message}`);
    }
    const fila = await get(db, 'SELECT COUNT(*) AS total FROM estrellas WHERE constelacion_id = 999');
    console.log(`Estrellas guardadas con constelacion_id 999: ${fila.total}`);
  } finally {
    await cerrar(db);
    console.log('\nConexion cerrada');
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exitCode = 1;
});