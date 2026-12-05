// Ejercicio 10 - Version corregida de app_defectuosa.cjs

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('node:path');

const app = express();
app.use(express.json());

// Si la base no se puede abrir se avisa en lugar de seguir sin conexion
const db = new sqlite3.Database(path.join(__dirname, 'etiquetas.sqlite'), err => {
  if (err) {
    console.error('No se pudo abrir la base:', err.message);
    process.exit(1);
  }
});

// nombre debe ser texto no vacio despues de trim
function nombreValido(nombre) {
  return typeof nombre === 'string' && nombre.trim() !== '';
}

// El id llega como texto en la URL debe ser un entero positivo
function leerId(texto) {
  if (!/^[1-9]\d*$/.test(texto)) return null;
  const id = Number(texto);
  return Number.isSafeInteger(id) ? id : null;
}

// Detecta el error de la restriccion UNIQUE de nombre
function esNombreRepetido(err) {
  return err.code === 'SQLITE_CONSTRAINT' && err.message.includes('UNIQUE');
}

// Respuesta 500 generica 
function errorInterno(res, err) {
  console.error(err.message);
  res.status(500).json({ error: 'Error interno del servidor' });
}

// El cuerpo debe ser un objeto JSON
function cuerpoEsObjeto(cuerpo) {
  return cuerpo && typeof cuerpo === 'object' && !Array.isArray(cuerpo);
}


// Correccion 1: busqueda con consulta parametrizada antes una comilla rompia la sentencia SQL
app.get('/api/etiquetas', (req, res) => {
  const buscar = req.query.buscar === undefined ? '' : req.query.buscar;
  if (typeof buscar !== 'string') {
    return res.status(400).json({ error: 'El parametro buscar no debe repetirse' });
  }
  db.all('SELECT * FROM etiquetas WHERE nombre LIKE ? ORDER BY id', [`%${buscar}%`], (err, filas) => {
    if (err) return errorInterno(res, err);   // Correccion 4: sin throw
    res.status(200).json(filas);
  });
});

// Correccion 2: se responde una sola vez y solo cuando termina el INSERT
app.post('/api/etiquetas', (req, res) => {
  if (!cuerpoEsObjeto(req.body) || !nombreValido(req.body.nombre)) {
    return res.status(400).json({ error: 'nombre debe ser un texto no vacio' });
  }
  const nombre = req.body.nombre.trim();

  db.run('INSERT INTO etiquetas(nombre) VALUES(?)', [nombre], function (err) {
    if (err) {
      if (esNombreRepetido(err)) {
        return res.status(409).json({ error: 'Ya existe una etiqueta con ese nombre' });
      }
      return errorInterno(res, err);
    }
    res.status(201).json({ id: this.lastID, nombre });
  });
});

// Correccion 3: PATCH revisa las filas afectadas (id inexistente -> 404)
app.patch('/api/etiquetas/:id', (req, res) => {
  const id = leerId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'El id debe ser un entero positivo' });
  }
  if (!cuerpoEsObjeto(req.body) || !nombreValido(req.body.nombre)) {
    return res.status(400).json({ error: 'nombre debe ser un texto no vacio' });
  }
  const nombre = req.body.nombre.trim();

  db.run('UPDATE etiquetas SET nombre = ? WHERE id = ?', [nombre, id], function (err) {
    if (err) {
      if (esNombreRepetido(err)) {
        return res.status(409).json({ error: 'Ya existe una etiqueta con ese nombre' });
      }
      return errorInterno(res, err);
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Etiqueta no encontrada' });
    }
    res.status(200).json({ id, nombre });
  });
});

// Correccion 3: DELETE revisa las filas afectadas (id inexistente -> 404)
app.delete('/api/etiquetas/:id', (req, res) => {
  const id = leerId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'El id debe ser un entero positivo' });
  }

  db.run('DELETE FROM etiquetas WHERE id = ?', [id], function (err) {
    if (err) return errorInterno(res, err);
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Etiqueta no encontrada' });
    }
    res.sendStatus(204); // exito sin cuerpo
  });
});

// Ruta inexistente -> 404 en JSON
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de errores (4 parametros): JSON mal escrito o errores inesperados
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo no es un JSON valido' });
  }
  errorInterno(res, err);
});

app.listen(3010, '127.0.0.1', () => console.log('Ejercicio 10: puerto 3010'));