// Ejercicio 7 - Actualizaciones condicionadas

const { run, get } = require('./db');

// Conexion que usara cambiarEstado
let db = null;
function usarConexion(conexion) {
  db = conexion;
}

const ESTADOS = ['recibido', 'clasificado', 'despachado'];

// Para cada estado nuevo, cual debe ser el estado anterior
// recibido no aparece porque ningun estado puede regresar a recibido
const ANTERIOR_ESPERADO = {
  clasificado: 'recibido',
  despachado: 'clasificado'
};

async function cambiarEstado(id, nuevoEstado) {
  // 1) Validar argumentos
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Argumento invalido: id debe ser un entero positivo');
  }
  if (!ESTADOS.includes(nuevoEstado)) {
    throw new Error(`Argumento invalido: el estado debe ser uno de ${ESTADOS.join(', ')}`);
  }

  // 2) UPDATE condicionado: solo cambia si el estado actual es el anterior esperado
  const anterior = ANTERIOR_ESPERADO[nuevoEstado];
  if (anterior !== undefined) {
    const resultado = await run(db,
      'UPDATE paquetes SET estado = ? WHERE id = ? AND estado = ?',
      [nuevoEstado, id, anterior]);

    if (resultado.changes === 1) {
      return { resultado: 'actualizado', id, estado: nuevoEstado };
    }
  }

  // 3) No se actualizo ninguna fila: hay que saber si el paquete existe
  const fila = await get(db, 'SELECT estado FROM paquetes WHERE id = ?', [id]);
  if (!fila) {
    return { resultado: 'no_encontrado', id };
  }

  // Existe pero el cambio no esta permitido
  return { resultado: 'transicion_invalida', id, estadoActual: fila.estado, estadoSolicitado: nuevoEstado };
}

module.exports = { usarConexion, cambiarEstado };