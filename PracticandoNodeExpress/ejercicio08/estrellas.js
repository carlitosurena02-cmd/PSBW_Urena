// Ejercicio 8 - Relaciones y consultas agregadas

const path = require('node:path');
const { run, get, all } = require('./db');

// Datos iniciales del material de apoyo
const datos = require(path.join(__dirname, '..', 'material_apoyo', 'ejercicio08', 'datos.json'));

// Conexion que usaran las funciones
let db = null;
function usarConexion(conexion) {
  db = conexion;
}

// Activa las claves foraneas y comprueba que de verdad quedaron activas
async function activarClavesForaneas() {
  await run(db, 'PRAGMA foreign_keys = ON');
  const fila = await get(db, 'PRAGMA foreign_keys');
  if (fila.foreign_keys !== 1) {
    throw new Error('No se pudieron activar las claves foraneas');
  }
  return fila.foreign_keys;
}

// Crea las tablas (si no existen) e inserta los datos iniciales sin duplicarlos
async function prepararBase() {
  await run(db, `
    CREATE TABLE IF NOT EXISTS constelaciones (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL UNIQUE CHECK (length(trim(nombre)) > 0)
    )`);

  await run(db, `
    CREATE TABLE IF NOT EXISTS estrellas (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL CHECK (length(trim(nombre)) > 0),
      brillo_registrado REAL NOT NULL CHECK (typeof(brillo_registrado) IN ('integer', 'real') AND brillo_registrado >= 0),
      constelacion_id INTEGER NOT NULL,
      FOREIGN KEY (constelacion_id) REFERENCES constelaciones(id)
    )`);

  // INSERT OR IGNORE + ids del JSON: si la fila ya existe, no se vuelve a insertar
  for (const c of datos.constelaciones) {
    await run(db, 'INSERT OR IGNORE INTO constelaciones (id, nombre) VALUES (?, ?)', [c.id, c.nombre]);
  }
  for (const e of datos.estrellas) {
    await run(db,
      'INSERT OR IGNORE INTO estrellas (id, nombre, brillo_registrado, constelacion_id) VALUES (?, ?, ?, ?)',
      [e.id, e.nombre, e.brillo_registrado, e.constelacion_id]);
  }
}

// Cuenta las filas de cada tabla
async function contarFilas() {
  const c = await get(db, 'SELECT COUNT(*) AS total FROM constelaciones');
  const e = await get(db, 'SELECT COUNT(*) AS total FROM estrellas');
  return { constelaciones: c.total, estrellas: e.total };
}

// Resumen por constelacion con JOIN y agregacion en una sola consulta
// LEFT JOIN conserva las constelaciones que no tienen estrellas
function resumenConstelaciones() {
  return all(db, `
    SELECT c.id,
           c.nombre,
           COUNT(e.id) AS cantidad_estrellas,
           AVG(e.brillo_registrado) AS promedio_brillo
    FROM constelaciones c
    LEFT JOIN estrellas e ON e.constelacion_id = c.id
    GROUP BY c.id, c.nombre
    ORDER BY c.id`);
}

module.exports = { usarConexion, activarClavesForaneas, prepararBase, contarFilas, resumenConstelaciones };