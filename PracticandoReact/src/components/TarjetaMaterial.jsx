import { estaDisponible } from "../utils/Materiales";

// Props recibidas mediante desestructuración
export default function TarjetaMaterial({ material, onVerDetalle, onCambiarReserva }) {
  const disponible = estaDisponible(material);

  return (
    <article className="tarjeta">
      <h3>{material.nombre}</h3>
      <p><strong>Categoría:</strong> {material.categoria}</p>
      <p><strong>Ubicación:</strong> {material.ubicacion}</p>
      <p className={disponible ? "estado disponible" : "estado reservado"}>
        {disponible ? "Disponible" : "Reservado"}
      </p>

      <div className="acciones">
        <button type="button" onClick={() => onVerDetalle(material.id)}>
          Ver detalle
        </button>
        <button type="button" onClick={() => onCambiarReserva(material.id)}>
          {disponible ? "Reservar" : "Liberar"}
        </button>
      </div>
    </article>
  );
}