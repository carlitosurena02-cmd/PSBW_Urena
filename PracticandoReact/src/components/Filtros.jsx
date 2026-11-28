import { categorias } from "../data/Materiales";

export default function Filtros({
  busqueda,
  setBusqueda,
  categoriaFiltro,
  setCategoriaFiltro,
  soloDisponibles,
  setSoloDisponibles,
  onLimpiar
}) {
  return (
    <section className="panel filtros">
      <h2>Buscar y filtrar</h2>

      <label htmlFor="busqueda">Buscar por nombre</label>
      <input
        id="busqueda"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Carton"
      />

      <label htmlFor="categoriaFiltro">Categoria</label>
      <select
        id="categoriaFiltro"
        value={categoriaFiltro}
        onChange={(e) => setCategoriaFiltro(e.target.value)}
      >
        <option value="Todas">Todas</option>
        {categorias.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <label className="casilla">
        <input
          type="checkbox"
          checked={soloDisponibles}
          onChange={(e) => setSoloDisponibles(e.target.checked)}
        />
        Solo disponibles
      </label>

      <button type="button" onClick={onLimpiar}>Limpiar filtros</button>
    </section>
  );
}