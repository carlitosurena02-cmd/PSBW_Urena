import TarjetaMaterial from "./TarjetaMaterial";

export default function ListaMateriales({ materiales, onVerDetalle, onCambiarReserva }) {
  if (materiales.length === 0) {
    return <p className="vacio">No hay materiales que coincidan con los filtros</p>;
  }

  return (
    <section className="lista">
      {materiales.map((material) => (
        <TarjetaMaterial
          key={material.id}
          material={material}
          onVerDetalle={onVerDetalle}
          onCambiarReserva={onCambiarReserva}
        />
      ))}
    </section>
  );
}