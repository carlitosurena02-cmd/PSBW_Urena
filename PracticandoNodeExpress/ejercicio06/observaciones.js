// Ejercicio 6 - Consultas con filtros y paginacion

const { get, all } = require('./db');

// Conexion que usara buscarObservaciones 
let db = null;
function usarConexion(conexion) {
  db = conexion;
}

// Revisa un filtro de texto opcional: si viene, debe ser texto no vacio
function validarTextoOpcional(valor, nombre) {
  if (valor === undefined) return;
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new Error(`${nombre} debe ser un texto no vacio`);
  }
}

async function buscarObservaciones({ categoria, texto, pagina = 1, limite = 5 } = {}) {
  // 1) Validar ANTES de consultar
  validarTextoOpcional(categoria, 'categoria');
  validarTextoOpcional(texto, 'texto');
  if (!Number.isInteger(pagina) || pagina < 1) {
    throw new Error('pagina debe ser un entero mayor o igual a 1');
  }
  if (!Number.isInteger(limite) || limite < 1 || limite > 20) {
    throw new Error('limite debe ser un entero entre 1 y 20');
  }

  // 2) Armar el WHERE solo con los filtros presentes
  //    Se concatenan fragmentos fijos; los valores van como parametros (?)
  const condiciones = [];
  const params = [];
  if (categoria !== undefined) {
    condiciones.push('categoria = ?');
    params.push(categoria);
  }
  if (texto !== undefined) {
    condiciones.push('descripcion LIKE ?');
    params.push(`%${texto}%`);
  }
  const where = condiciones.length > 0 ? 'WHERE ' + condiciones.join(' AND ') : '';

  // 3) Total de coincidencias. Todas, no solo las de la pagina
  const fila = await get(db, `SELECT COUNT(*) AS total FROM observaciones ${where}`, params);

  // 4) Filas de la pagina pedida, siempre ordenadas por id
  const offset = (pagina - 1) * limite;
  const datos = await all(db,
    `SELECT id, categoria, descripcion, fecha FROM observaciones ${where} ORDER BY id ASC LIMIT ? OFFSET ?`,
    [...params, limite, offset]);

  return { total: fila.total, pagina, limite, datos };
}

module.exports = { usarConexion, buscarObservaciones };