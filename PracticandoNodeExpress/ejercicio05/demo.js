// Ejercicio 5 - Script de demostracion

const path = require('node:path');
const { abrir, all, cerrar } = require('./db');
const { usarConexion, insertarLote } = require('./muestras');

// Si se pasa una ruta se usa esa base si no, la base principal del ejercicio
const rutaBase = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(__dirname, 'muestras.sqlite');

async function mostrarFilas(db, titulo) {
  const filas = await all(db, 'SELECT id, codigo, masa_gramos FROM muestras ORDER BY id');
  console.log(`\n${titulo}`);
  console.table(filas);
}

async function probarLote(db, nombre, lote) {
  console.log(`\n========== ${nombre} ==========`);
  console.log('Lote:', JSON.stringify(lote));
  await mostrarFilas(db, 'Filas ANTES:');
  try {
    const cantidad = await insertarLote(lote);
    console.log(`Resultado: COMMIT, se insertaron ${cantidad} muestras`);
  } catch (err) {
    console.log(`Resultado: ${err.message}`);
  }
  await mostrarFilas(db, 'Filas DESPUES:');
}

async function main() {
  console.log(`Base utilizada: ${rutaBase}`);
  const db = await abrir(rutaBase);
  usarConexion(db);
  try {
    await probarLote(db, 'Prueba 1 - Lote correcto', [
      { codigo: 'M011', masa_gramos: 1.1 },
      { codigo: 'M012', masa_gramos: 2.2 }
    ]);
    await probarLote(db, 'Prueba 2 - Codigo repetido (debe hacer ROLLBACK)', [
      { codigo: 'M010', masa_gramos: 1.2 },
      { codigo: 'M001', masa_gramos: 5 }
    ]);
    await probarLote(db, 'Prueba 3 - Masa invalida (se rechaza antes de la base)', [
      { codigo: 'M020', masa_gramos: -3 }
    ]);
  } finally {
    // Se cierra la conexion cuando todas las operaciones terminaron
    await cerrar(db);
    console.log('\nConexion cerrada');
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exitCode = 1;
});