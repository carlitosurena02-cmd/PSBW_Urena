// Ejercicio 6 - Script de demostracion

const path = require('node:path');
const { abrir, cerrar } = require('./db');
const { usarConexion, buscarObservaciones } = require('./observaciones');

const rutaBase = path.join(__dirname, 'observaciones.sqlite');

async function probar(nombre, filtros) {
  console.log(`\n========== ${nombre} ==========`);
  console.log('Filtros:', JSON.stringify(filtros));
  try {
    const resultado = await buscarObservaciones(filtros);
    console.log(`total: ${resultado.total}, pagina: ${resultado.pagina}, limite: ${resultado.limite}`);
    console.log('ids en datos:', resultado.datos.map(fila => fila.id));
    console.table(resultado.datos);
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
}

async function main() {
  const db = await abrir(rutaBase);
  usarConexion(db);
  try {
    await probar('Prueba 1 - Ejemplo del PDF', { categoria: 'flora', texto: 'hojas', pagina: 2, limite: 2 });
    await probar('Prueba 2 - Pagina sin filas', { categoria: 'flora', texto: 'hojas', pagina: 10, limite: 2 });
    await probar('Prueba 3 - Paginacion invalida', { categoria: 'flora', pagina: 1, limite: 0 });
    await probar('Prueba 4 - Sin coincidencias', { categoria: 'flora', texto: 'cuarzo' });
  } finally {
    await cerrar(db);
    console.log('\nConexion cerrada');
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exitCode = 1;
});