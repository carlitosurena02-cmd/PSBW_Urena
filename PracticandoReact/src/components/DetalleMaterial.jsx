import { describirMaterial, estaDisponible } from "../utils/Materiales";

export default function DetalleMaterial({ idSeleccionado, material, onCerrar }) {

  // no hay seleccion
  if (idSeleccionado === null) {
    return (
      <section className="panel detalle">
        <h2>Detalle</h2>
        <p>Selecciona un material para consultar sus datos</p>
      </section>
    );
  }

  // hay un id seleccionado, pero find no encontro el material
  if (!material) {
    return (
      <section className="panel detalle">
        <h2>Detalle</h2>
        <p className="mensaje error">
          El material seleccionado ya no existe.
        </p>
        <button type="button" onClick={onCerrar}>Cerrar detalle</button>
      </section>
    );
  }

  // se muestra la informacion completa
  return (
    <section className="panel detalle">
      <h2>Detalle</h2>
      <p><strong>{describirMaterial(material)}</strong></p>
      <p><strong>ID:</strong> {material.id}</p>
      <p><strong>Nombre:</strong> {material.nombre}</p>
      <p><strong>Descripción:</strong> {material.descripcion}</p>
      <p><strong>Categoría:</strong> {material.categoria}</p>
      <p><strong>Ubicación:</strong> {material.ubicacion}</p>
      <p><strong>Estado:</strong> {estaDisponible(material) ? "Disponible" : "Reservado"}</p>
      <button type="button" onClick={onCerrar}>Cerrar detalle</button>
    </section>
  );
}