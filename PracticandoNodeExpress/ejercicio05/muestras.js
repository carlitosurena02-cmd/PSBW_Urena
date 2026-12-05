// Ejercicio 5 - Insercion multiple con transaccion

const { run } = require('./db');

// Conexion que usara insertarLote
let db = null;
function usarConexion(conexion) {
  db = conexion;
}

// Revisa el lote completo ANTES de tocar la base
function validarLote(muestras) {
  if (!Array.isArray(muestras) || muestras.length === 0) {
    return 'El lote debe ser un arreglo con al menos una muestra';
  }
  for (let i = 0; i < muestras.length; i++) {
    const muestra = muestras[i];
    if (!muestra || typeof muestra !== 'object') {
      return `La muestra ${i} debe ser un objeto`;
    }
    if (typeof muestra.codigo !== 'string' || muestra.codigo.trim() === '') {
      return `La muestra ${i} debe tener un codigo de texto no vacio`;
    }
    if (typeof muestra.masa_gramos !== 'number' || !Number.isFinite(muestra.masa_gramos) || muestra.masa_gramos <= 0) {
      return `La muestra ${i} debe tener una masa_gramos numerica, finita y positiva`;
    }
  }
  return null; // lote valido
}

// Inserta todas las muestras o ninguna
async function insertarLote(muestras) {
  // 1) Validacion: si falla, no se ejecuta nada en la base
  const errorValidacion = validarLote(muestras);
  if (errorValidacion) {
    throw new Error(`Lote rechazado sin modificar la base: ${errorValidacion}`);
  }

  // 2) Transaccion
  await run(db, 'BEGIN');
  try {
    for (const muestra of muestras) {
      // Consulta parametrizada: los valores van aparte en el arreglo
      await run(db, 'INSERT INTO muestras(codigo, masa_gramos) VALUES (?, ?)',
        [muestra.codigo.trim(), muestra.masa_gramos]);
    }
    // 3) Todos los INSERT terminaron bien: se confirma
    await run(db, 'COMMIT');
    return muestras.length;
  } catch (err) {
    // 4) Algun INSERT fallo: se deshace todo lo del lote
    await run(db, 'ROLLBACK');
    throw new Error(`Lote revertido con ROLLBACK: ${err.message}`);
  }
}

module.exports = { usarConexion, insertarLote };