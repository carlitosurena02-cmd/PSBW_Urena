/* 
    Ejercicio 2 · Interfaz dividida en componentes
        Construye una interfaz que incluya, como mínimo:
        • Encabezado.
        • Formulario de registro.
        • Controles de búsqueda y filtro.
        • Lista de materiales.
        • Tarjeta de material.
        • Sección de detalle.
        Cada tarjeta mostrará nombre, categoría, ubicación y disponibilidad. Requisitos:
        • Generar las tarjetas mediante map.
        • Utilizar una key estable.
        • Enviar los datos de cada material mediante props.
        • Recibir las props de al menos un componente mediante desestructuración.
        • Mantener el arreglo de materiales en un estado del componente que coordine la aplicación.
        Los componentes hijos podrán solicitar cambios mediante funciones recibidas por props. No deberán modificar
        directamente las props 
*/

export default function Encabezado() {
  return (
    <header className="encabezado">
      <h1>Segunda Vida</h1>
      <p>Banco de materiales para maquetas</p>
    </header>
  );
}