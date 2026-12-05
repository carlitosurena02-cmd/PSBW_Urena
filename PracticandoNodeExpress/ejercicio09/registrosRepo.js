// Ejercicio 9 - Modulo de consultas SQL (separado de las rutas)

const { get, all } = require('./db');

// Recibe filtros YA validados y devuelve { total, pagina, limite, datos }
async function buscarRegistros(db, { estacion, minimo, maximo, pagina, limite }) {
  // Armar el WHERE solo con los filtros presenteslos valores van como parametros
  const condiciones = [];
  const params = [];

  if (estacion !== undefined) {
    // COLLATE NOCASE: compara sin distinguir mayusculas en A-Z
    condiciones.push('estacion = ? COLLATE NOCASE');
    params.push(estacion);
  }
  if (minimo !== undefined) {
    condiciones.push('temperatura >= ?');
    params.push(minimo);
  }
  if (maximo !== undefined) {
    condiciones.push('temperatura <= ?');
    params.push(maximo);
  }
  const where = condiciones.length > 0 ? 'WHERE ' + condiciones.join(' AND ') : '';

  // Total de coincidencias (todas, no solo las de la pagina)
  const fila = await get(db, `SELECT COUNT(*) AS total FROM registros ${where}`, params);

  // Filas de la pagina pedida, siempre ordenadas por id
  const offset = (pagina - 1) * limite;
  const datos = await all(db,
    `SELECT id, estacion, temperatura, fecha FROM registros ${where} ORDER BY id ASC LIMIT ? OFFSET ?`,
    [...params, limite, offset]);

  return { total: fila.total, pagina, limite, datos };
}

module.exports = { buscarRegistros };