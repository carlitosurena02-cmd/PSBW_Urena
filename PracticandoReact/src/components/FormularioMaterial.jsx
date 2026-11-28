/* 
Ejercicio 3 · Formulario controlado y validación

Crea un formulario para registrar un material con nombre, descripción, categoría mediante un select y
ubicación. Todos los campos deberán estar controlados mediante estado. Al enviar el formulario:
1. Evita la recarga de la página.
2. Comprueba que todos los campos tengan información.
3. Rechaza entradas que contengan únicamente espacios.
4. Rechaza un material con el mismo nombre y ubicación que otro existente, sin distinguir mayúsculas ni
espacios al principio o al final.
5. Si los datos son válidos, agrega el material con un identificador único y reservado: false.
6. Limpia el formulario y muestra una confirmación.
Si hay un error, conserva los datos capturados y muestra un mensaje dentro de la interfaz. No utilices alert().
Ejemplo: si ya existe “Cartón corrugado” en “Estante A”, registrar “ cartón corrugado ” en “ESTANTE A” deberá
rechazarse. El mismo nombre en otra ubicación sí podrá registrarse.

*/


import { useState } from "react";
import { categorias } from "../data/Materiales";

export default function FormularioMaterial({ onRegistrar, mensaje }) {
  // Cada campo esta controlado por su propio estado
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [ubicacion, setUbicacion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 

    const registrado = onRegistrar({ nombre, descripcion, categoria, ubicacion });

    if (registrado) {
      setNombre("");
      setDescripcion("");
      setCategoria("");
      setUbicacion("");
    }
  };

  return (
    <section className="panel">
      <h2>Registrar material</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <label htmlFor="descripcion">Descripcion</label>
        <input
          id="descripcion"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <label htmlFor="categoria">Categoria</label>
        <select
          id="categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Selecciona una categoria</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <label htmlFor="ubicacion">Ubicacion</label>
        <input
          id="ubicacion"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
        />

        <button type="submit">Registrar</button>
      </form>

      {mensaje.texto && (
        <p className={mensaje.tipo === "error" ? "mensaje error" : "mensaje exito"}>
          {mensaje.texto}
        </p>
      )}
    </section>
  );
}