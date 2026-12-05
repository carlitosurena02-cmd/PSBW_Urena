// Ejercicio 2 - Estadisticas con filtros

const express = require('express');

const app = express();
const PUERTO = 3002;

app.use(express.json());

// Devuelve true si el valor es un numero de tipo number y finito
function esNumeroFinito(valor) {
  return typeof valor === 'number' && Number.isFinite(valor);
}

// Redondea a dos decimales y conserva el tipo number
function redondear2(valor) {
  return Math.round(valor * 100) / 100;
}

app.post('/api/estadisticas', (req, res) => {
  const cuerpo = req.body;

  // A) El cuerpo debe ser un objeto
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) {
    return res.status(400).json({ error: 'El cuerpo debe ser un objeto JSON con la propiedad mediciones' });
  }

  const { mediciones, minimo, maximo } = cuerpo;

  // B) mediciones debe ser un arreglo con al menos un elemento
  if (!Array.isArray(mediciones) || mediciones.length === 0) {
    return res.status(400).json({ error: 'La propiedad mediciones debe ser un arreglo con al menos un elemento' });
  }

  // C) Validar TODO el arreglo: cada elemento debe ser un numero finito
  const errores = [];
  mediciones.forEach((valor, indice) => {
    if (!esNumeroFinito(valor)) {
      errores.push({ indice, valor, motivo: 'Debe ser un numero finito; no se aceptan texto, null ni otros tipos' });
    }
  });
  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  // D) Validar los limites solo si vienen en el cuerpo
  if (minimo !== undefined && !esNumeroFinito(minimo)) {
    return res.status(400).json({ error: 'El limite minimo debe ser un numero finito' });
  }
  if (maximo !== undefined && !esNumeroFinito(maximo)) {
    return res.status(400).json({ error: 'El limite maximo debe ser un numero finito' });
  }
  if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
    return res.status(400).json({ error: 'El limite minimo no puede ser mayor que el maximo' });
  }

  // E) Filtrar 
  const seleccionadas = mediciones.filter(valor =>
    (minimo === undefined || valor >= minimo) &&
    (maximo === undefined || valor <= maximo)
  );

  // F) Sin coincidencias: no se divide entre cero
  if (seleccionadas.length === 0) {
    return res.status(200).json({ cantidad: 0, promedio: null, minimo: null, maximo: null });
  }

  // G) Calcular estadisticas sobre las mediciones seleccionadas
  const suma = seleccionadas.reduce((acumulado, valor) => acumulado + valor, 0);

  return res.status(200).json({
    cantidad: seleccionadas.length,
    promedio: redondear2(suma / seleccionadas.length),
    minimo: Math.min(...seleccionadas),
    maximo: Math.max(...seleccionadas)
  });
});

// Ruta inexistente -> 404 en JSON
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de errores 
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo no es un JSON valido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 2 escuchando en http://localhost:${PUERTO}`);
});