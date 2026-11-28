export default function Resumen({ total, disponibles, reservados, resultados }) {
  return (
    <section className="panel resumen">
      <h2>Resumen</h2>
      <ul>
        <li>Total registrados: <strong>{total}</strong></li>
        <li>Disponibles: <strong>{disponibles}</strong></li>
        <li>Reservados: <strong>{reservados}</strong></li>
        <li>
          Resultados con los filtros actuales:{" "}
          <strong>{resultados === 1 ? "1 material" : `${resultados} materiales`}</strong>
        </li>
      </ul>

      {disponibles === 0 && (
        <p className="mensaje error">No hay materiales disponibles en este momento</p>
      )}
    </section>
  );
}