// Funciones auxiliares: convierten los callbacks de sqlite3 en promesas
const sqlite3 = require('sqlite3');

// Abre la base y la CREA si todavia no existe
function abrir(ruta) {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, err => {
      if (err) reject(err);
      else resolve(db);
    });
  });
}

// Ejecuta INSERT, UPDATE, DELETE, CREATE, PRAGMA
function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    // function (no flecha) para poder leer this.changes y this.lastID
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes, lastID: this.lastID });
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

module.exports = { abrir, run, get, all, cerrar };