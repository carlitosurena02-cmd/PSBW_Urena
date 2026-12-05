// Ejercicio 4 - Router de operaciones
const express = require('express');

const router = express.Router();

// Crea un error con su codigo HTTP para enviarlo al middleware
function crearError(status, mensaje) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

// Lee un parametro de la query, lo convierte y lo valida
// Vacio, repetido, no numerico o no finito -> error 400
function leerNumero(query, nombre) {
  const texto = query[nombre];

  if (texto === undefined) {
    throw crearError(400, `Falta el parametro ${nombre}`);
  }
  if (typeof texto !== 'string') {
    throw crearError(400, `El parametro ${nombre} no debe repetirse`);
  }
  if (texto.trim() === '') {
    throw crearError(400, `El parametro ${nombre} no puede estar vacio`);
  }

  const numero = Number(texto);
  if (!Number.isFinite(numero)) {
    throw crearError(400, `El parametro ${nombre} debe ser un numero finito`);
  }
  return numero;
}

// GET /api/operaciones/division?a=...&b=...
router.get('/division', (req, res) => {
  const a = leerNumero(req.query, 'a');
  const b = leerNumero(req.query, 'b');

  if (b === 0) {
    throw crearError(422, 'Operacion no permitida: division entre cero');
  }
  res.status(200).json({ resultado: a / b });
});

// GET /api/operaciones/raiz?valor=...
router.get('/raiz', (req, res) => {
  const valor = leerNumero(req.query, 'valor');

  if (valor < 0) {
    throw crearError(422, 'Operacion no permitida: raiz de un numero negativo');
  }
  res.status(200).json({ resultado: Math.sqrt(valor) });
});

module.exports = router;