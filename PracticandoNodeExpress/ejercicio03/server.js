// Ejercicio 3 - Validaciones mediante middleware

const express = require('express');

const app = express();
const PUERTO = 3003;

app.use(express.json());

// Revisa un campo y agrega su error al arreglo si no es valido
function validarCampo(cuerpo, campo, minimo, maximo, errores) {
  const valor = cuerpo[campo];

  if (valor === undefined) {
    errores.push({ campo, motivo: 'Es obligatorio' });
  } else if (typeof valor !== 'number' || !Number.isFinite(valor)) {
    errores.push({ campo, motivo: 'Debe ser un numero finito; no se aceptan texto, null ni otros tipos' });
  } else if (valor < minimo || valor > maximo) {
    errores.push({ campo, motivo: `Debe estar entre ${minimo} y ${maximo}` });
  }
}

// Middleware valida el cuerpo ANTES de llegar a la ruta
function validarCoordenadas(req, res, next) {
  const cuerpo = req.body;

  // El cuerpo debe ser un objeto
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) {
    return res.status(400).json({
      errores: [{ campo: 'cuerpo', motivo: 'Debe ser un objeto JSON con latitud y longitud' }]
    });
  }

  // Se revisan los DOS campos y se acumulan los errores
  const errores = [];
  validarCampo(cuerpo, 'latitud', -90, 90, errores);
  validarCampo(cuerpo, 'longitud', -180, 180, errores);

  // Si hay errores se responde aqui y la ruta NO se ejecuta
  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }


  next();
}

// La ruta solo se ejecuta si el middleware llamo a next()
app.post('/api/coordenadas', validarCoordenadas, (req, res) => {
  const { latitud, longitud } = req.body;
  res.status(200).json({ valida: true, coordenadas: { latitud, longitud } });
});

// Ruta inexistente -> 404 en JSON
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de errores (4 parametros)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo no es un JSON valido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 3 escuchando en http://localhost:${PUERTO}`);
});