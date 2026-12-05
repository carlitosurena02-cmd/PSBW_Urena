// Funciones auxiliares: convierten los callbacks de sqlite3 en promesas
const sqlite3 = require('sqlite3');

// Abre una base que YA existe, no crea archivos nuevos
function abrir(ruta) {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE, err => {
      if (err) reject(err);
      else resolve(db);
    });
  });
}

// Devuelve UNA fila de un SELECT o undefined si no hay
function get(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, fila) => {
      if (err) reject(err);
      else resolve(fila);
    });
  });
}

// Devuelve todas las filas de un SELECT
function all(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, filas) => {
      if (err) reject(err);
      else resolve(filas);
    });
  });
}

// Cierra la conexion
function cerrar(db) {
  return new Promise((resolve, reject) => {
    db.close(err => {
      if (err) reject(err);
      else resolve();
    });
  });
}

module.exports = { abrir, get, all, cerrar };