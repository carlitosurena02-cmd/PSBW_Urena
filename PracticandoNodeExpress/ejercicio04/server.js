// Ejercicio 4 - Router y manejo centralizado de errores
const express = require('express');
const operacionesRouter = require('./operacionesRouter');

const app = express();
const PUERTO = 3004;

app.use(express.json());

// Todas las rutas del router quedan bajo /api/operaciones
app.use('/api/operaciones', operacionesRouter);

// Ruta inexistente -> 404 en JSON
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware central de errores (4 parametros)
app.use((err, req, res, next) => {
  // Errores esperados (400, 422): se envia su codigo y su mensaje
  if (err.status && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }
  // Errores inesperados: 500 con mensaje generico
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 4 escuchando en http://localhost:${PUERTO}`);
});