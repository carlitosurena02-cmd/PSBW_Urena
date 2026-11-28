import "./App.css";
import { materialesIniciales } from "./data/Materiales";
import Encabezado from "./components/Encabezado";
import ListaMateriales from "./components/ListaMateriales";
import { normalizarTexto, estaDisponible } from "./utils/Materiales";
import Filtros from "./components/Filtros";
import FormularioMaterial from "./components/FormularioMaterial";
import DetalleMaterial from "./components/DetalleMaterial";
import Resumen from "./components/Resumen";
import { useState, useEffect } from "react";

const CLAVE_STORAGE = "segunda-vida-materiales";

export default function App() {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    const inicial = guardado === null ? materialesIniciales : JSON.parse(guardado);

    const [materiales, setMateriales] = useState(inicial);
    const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });
    const [busqueda, setBusqueda] = useState("");
    const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
    const [soloDisponibles, setSoloDisponibles] = useState(false);
    const [idSeleccionado, setIdSeleccionado] = useState(null);


    useEffect(() => {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(materiales));
    }, [materiales]);
    

    const registrarMaterial = (datos) => {
    const nombre = datos.nombre.trim();
    const descripcion = datos.descripcion.trim();
    const categoria = datos.categoria.trim();
    const ubicacion = datos.ubicacion.trim();


    // Campos vacios o con solo espacios (trim los deja en "")
    if (!nombre || !descripcion || !categoria || !ubicacion) {
      setMensaje({ texto: "Todos los campos son obligatorios y no pueden contener solo espacios.", tipo: "error" });
      return false;
    }

    // Duplicado: mismo nombre y misma ubicacion, sin importar mayusculas ni espacios
    const duplicado = materiales.find(
      (m) =>
        normalizarTexto(m.nombre) === normalizarTexto(nombre) &&
        normalizarTexto(m.ubicacion) === normalizarTexto(ubicacion)
    );

    if (duplicado) {
      setMensaje({ texto: `Ya existe "${duplicado.nombre}" en "${duplicado.ubicacion}".`, tipo: "error" });
      return false;
    }

    const nuevo = {
      id: "mat-" + Date.now(),
      nombre,
      descripcion,
      categoria,
      ubicacion,
      reservado: false
    };

    setMateriales([...materiales, nuevo]);
    setMensaje({ texto: `Material "${nombre}" registrado correctamente.`, tipo: "exito" });
    return true;
  };


  const materialesFiltrados = materiales.filter((m) => {
    const coincideNombre = normalizarTexto(m.nombre).includes(normalizarTexto(busqueda));
    const coincideCategoria = categoriaFiltro === "Todas" || m.categoria === categoriaFiltro;
    const coincideDisponible = !soloDisponibles || estaDisponible(m);
    return coincideNombre && coincideCategoria && coincideDisponible;
  });

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoriaFiltro("Todas");
    setSoloDisponibles(false);
  };

  const materialSeleccionado = materiales.find((m) => m.id === idSeleccionado);

  const cambiarReserva = (id) => {
    const actualizados = materiales.map((m) => {
      if (m.id === id) {
        return { ...m, reservado: !m.reservado };
      }
      return m;
    });
    setMateriales(actualizados);
  };

  const total = materiales.length;
  const disponibles = materiales.filter(estaDisponible).length;
  const reservados = total - disponibles;
  const resultados = materialesFiltrados.length;


  const restablecerDatos = () => {
    setMateriales(materialesIniciales);
    limpiarFiltros();
    setIdSeleccionado(null);
    setMensaje({ texto: "", tipo: "" });
  };

  return (
    <div className="app">
      <Encabezado />

      <div className="contenido">
        <aside className="columna">
          <FormularioMaterial onRegistrar={registrarMaterial} mensaje={mensaje} />

          <Resumen
            total={total}
            disponibles={disponibles}
            reservados={reservados}
            resultados={resultados}
          />

          <button type="button" className="restablecer" onClick={restablecerDatos}>
            Restablecer datos iniciales
          </button>

        </aside>

        <main className="columna-principal">

          <Filtros
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            categoriaFiltro={categoriaFiltro}
            setCategoriaFiltro={setCategoriaFiltro}
            soloDisponibles={soloDisponibles}
            setSoloDisponibles={setSoloDisponibles}
            onLimpiar={limpiarFiltros}
          />

          <ListaMateriales
            materiales={materialesFiltrados}
            onVerDetalle={setIdSeleccionado}
            onCambiarReserva={cambiarReserva}
          />

        </main>

        <aside className="columna">

          <DetalleMaterial
            idSeleccionado={idSeleccionado}
            material={materialSeleccionado}
            onCerrar={() => setIdSeleccionado(null)}
          />

        </aside>
      </div>
    </div>
  );
}