// Ejercicio 7 - Script de demostracion

const path = require('node:path');
const { abrir, get, all, cerrar } = require('./db');
const { usarConexion, cambiarEstado } = require('./paquetes');

// Si se pasa una ruta se usa esa base, si no, la base principal del ejercicio
const rutaBase = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(__dirname, 'paquetes.sqlite');

async function probar(db, nombre, id, nuevoEstado) {
  console.log(`\n========== ${nombre} ==========`);
  console.log(`cambiarEstado(${JSON.stringify(id)}, ${JSON.stringify(nuevoEstado)})`);
  try {
    const respuesta = await cambiarEstado(id, nuevoEstado);
    console.log('Resultado:', JSON.stringify(respuesta));
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
  // Consulta despues del intento para demostrar el estado final
  if (Number.isInteger(id)) {
    const fila = await get(db, 'SELECT id, codigo, estado FROM paquetes WHERE id = ?', [id]);
    console.log('Estado final en la base:', fila ? JSON.stringify(fila) : 'no existe la fila');
  }
}

async function main() {
  console.log(`Base utilizada: ${rutaBase}`);
  const db = await abrir(rutaBase);
  usarConexion(db);
  try {
    console.log('\nPaquetes al inicio:');
    console.table(await all(db, 'SELECT id, codigo, estado FROM paquetes ORDER BY id'));

    await probar(db, 'Prueba 1 - id 1 de recibido a clasificado (permitido)', 1, 'clasificado');
    await probar(db, 'Prueba 2 - id 2 de clasificado a recibido (invalido)', 2, 'recibido');
    await probar(db, 'Prueba 3 - id 999 (no encontrado)', 999, 'clasificado');
    await probar(db, 'Prueba 4 - Argumento invalido', 1, 'perdido');

    console.log('\nPaquetes al final:');
    console.table(await all(db, 'SELECT id, codigo, estado FROM paquetes ORDER BY id'));
  } finally {
    await cerrar(db);
    console.log('\nConexion cerrada');
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exitCode = 1;
});