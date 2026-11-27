import { useState } from "react";
import "./App.css";
import { materialesIniciales } from "./data/Materiales";
import Encabezado from "./components/Encabezado";
import ListaMateriales from "./components/ListaMateriales";

export default function App() {
  
  const [materiales, setMateriales] = useState(materialesIniciales);

  return (
    <div className="app">
      <Encabezado />

      <div className="contenido">
        <aside className="columna">
          
        </aside>

        <main className="columna-principal">
         
          <ListaMateriales materiales={materiales} />
        </main>

        <aside className="columna">
         
        </aside>
      </div>
    </div>
  );
}