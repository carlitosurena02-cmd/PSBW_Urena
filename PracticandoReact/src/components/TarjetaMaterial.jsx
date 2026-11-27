import { estaDisponible } from "../utils/Materiales";


export default function TarjetaMaterial({ material }) {
  const disponible = estaDisponible(material);

  return (
    <article className="tarjeta">
      <h3>{material.nombre}</h3>
      <p><strong>Categoria:</strong> {material.categoria}</p>
      <p><strong>Ubicacion:</strong> {material.ubicacion}</p>
      <p className={disponible ? "estado disponible" : "estado reservado"}>
        {disponible ? "Disponible" : "Reservado"}
      </p>

      <div className="acciones">
        
      </div>
    </article>
  );
}