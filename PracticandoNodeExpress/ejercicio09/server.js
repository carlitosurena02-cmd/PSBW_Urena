// Ejercicio 9 - API con filtros combinados y SQLite3

const express = require('express');
const path = require('node:path');
const { abrir } = require('./db');
const { buscarRegistros } = require('./registrosRepo');

const PUERTO = 3009;


const rutaBase = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.join(__dirname, 'registros.sqlite');

// Crea un error con su codigo HTTP para el middleware 
function crearError(status, mensaje) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

// Revisa que un parametro sea un solo texto no vacio (no repetido)
function leerTexto(query, nombre) {
  const texto = query[nombre];
  if (texto === undefined) return undefined;
  if (typeof texto !== 'string') throw crearError(400, `El parametro ${nombre} no debe repetirse`);
  if (texto.trim() === '') throw crearError(400, `El parametro ${nombre} no puede estar vacio`);
  return texto;
}

// Parametro numerico opcional: vacio, repetido, no numerico o no finito -> 400
function leerNumero(query, nombre) {
  const texto = leerTexto(query, nombre);
  if (texto === undefined) return undefined;
  const numero = Number(texto);
  if (!Number.isFinite(numero)) throw crearError(400, `El parametro ${nombre} debe ser un numero finito`);
  return numero;
}

// Parametro entero opcional con valor predeterminado y rango permitido
// si maximo es undefined no hay limite superior
function leerEntero(query, nombre, predeterminado, minimo, maximo) {
  const texto = leerTexto(query, nombre);
  if (texto === undefined) return predeterminado;
  if (!/^\d+$/.test(texto)) throw crearError(400, `El parametro ${nombre} debe ser un entero`);
  const numero = Number(texto);
  if (numero < minimo) {
    throw crearError(400, `El parametro ${nombre} debe ser mayor o igual a ${minimo}`);
  }
  if (maximo !== undefined && numero > maximo) {
    throw crearError(400, `El parametro ${nombre} debe estar entre ${minimo} y ${maximo}`);
  }
  return numero;
}

async function iniciar() {
  const db = await abrir(rutaBase);
  const app = express();


  app.get('/api/registros', async (req, res) => {
    // 1) Validar TODO antes de consultar
    const estacion = leerTexto(req.query, 'estacion');
    const minimo = leerNumero(req.query, 'minimo');
    const maximo = leerNumero(req.query, 'maximo');
    if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
      throw crearError(400, 'El parametro minimo no puede ser mayor que maximo');
    }
    const pagina = leerEntero(req.query, 'pagina', 1, 1);
    const limite = leerEntero(req.query, 'limite', 5, 1, 20);

    // 2) Consultar el SQL esta en registrosRepo.js y responder al terminar
    const resultado = await buscarRegistros(db, { estacion, minimo, maximo, pagina, limite });
    res.status(200).json(resultado);
  });

  // Ruta inexistente -> 404 en JSON
  app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
  });

  // Middleware central de errores (4 parametros)
  app.use((err, req, res, next) => {
    if (err.status && err.status >= 400 && err.status < 500) {
      return res.status(err.status).json({ error: err.message });
    }
    // Errores de SQLite3 u otros inesperados: 500 generico, sin SQL ni rutas internas
    console.error(err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  });

  app.listen(PUERTO, () => {
    console.log(`Ejercicio 9 escuchando en http://localhost:${PUERTO}`);
    console.log(`Base utilizada: ${rutaBase}`);
  });
}

iniciar().catch(err => {
  console.error('No se pudo iniciar el servidor:', err.message);
  process.exitCode = 1;
});