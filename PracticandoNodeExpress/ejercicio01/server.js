// Ejercicio 1 - Conversion de duraciones por lote
const express = require('express'); 

const app = express();            
const PUERTO = 3001;               

app.use(express.json());            

// Revisa un valor, devuelve el motivo si es invalido, o null si es valido.
function motivoInvalido(valor) {
  if (typeof valor !== 'number') {
    return 'Debe ser un numero; no se aceptan texto, null ni otros tipos';
  }
  if (!Number.isFinite(valor)) {
    return 'Debe ser un numero finito';
  }
  if (!Number.isInteger(valor)) {
    return 'Debe ser un numero entero, sin decimales';
  }
  if (!Number.isSafeInteger(valor)) {
    return 'Esta fuera del rango de enteros seguros de JavaScript';
  }
  if (valor < 0) {
    return 'No puede ser negativo';
  }
  return null; // sin problemas
}

// Convierte un total de segundos a horas, minutos y segundos.
function convertir(total) {
  return {
    segundosOriginales: total,
    horas: Math.floor(total / 3600),            // 3600 segundos = 1 hora
    minutos: Math.floor((total % 3600) / 60),   // lo que sobra de las horas, en minutos
    segundos: total % 60                        // lo que sobra de los minutos
  };
}


app.post('/api/duraciones', (req, res) => {
  const cuerpo = req.body;

  // A) El cuerpo debe ser un objeto (no vacio, no arreglo)
  if (!cuerpo || typeof cuerpo !== 'object' || Array.isArray(cuerpo)) {
    return res.status(400).json({ error: 'El cuerpo debe ser un objeto JSON con la propiedad segundos' });
  }

  const { segundos } = cuerpo;

  // B) Error general: falta el arreglo o esta vacio
  if (!Array.isArray(segundos) || segundos.length === 0) {
    return res.status(400).json({ error: 'La propiedad segundos debe ser un arreglo con al menos un elemento' });
  }

  // C) Revisar TODOS los elementos antes de convertir
  const errores = [];
  segundos.forEach((valor, indice) => {
    const motivo = motivoInvalido(valor);
    if (motivo) {
      errores.push({ indice, valor, motivo });
    }
  });

  // D) Si hay al menos un error, se rechaza el lote completo
  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  // E) Todo valido, se convierte conservando el orden
  const resultados = segundos.map(convertir);
  return res.status(200).json({ resultados });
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
  console.log(`Ejercicio 1 escuchando en http://localhost:${PUERTO}`);
});