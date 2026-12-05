// Funciones auxiliares: convierten los callbacks de sqlite3 en promesas
const sqlite3 = require('sqlite3');

// Abre una base que YA existe
function abrir(ruta) {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE, err => {
      if (err) reject(err);
      else resolve(db);
    });
  });
}

// Ejecuta INSERT, UPDATE, DELETE, BEGIN, COMMIT, ROLLBACK
function run(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    // function para poder leer this.changes y this.lastID
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes, lastID: this.lastID });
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

module.exports = { abrir, run, all, cerrar };