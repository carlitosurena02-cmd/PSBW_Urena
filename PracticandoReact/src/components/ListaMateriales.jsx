import TarjetaMaterial from "./TarjetaMaterial";

export default function ListaMateriales({ materiales }) {
  return (
    <section className="lista">
      {materiales.map((material) => (
        <TarjetaMaterial key={material.id} material={material} />
      ))}
    </section>
  );
}