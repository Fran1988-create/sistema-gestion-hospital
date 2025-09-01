// src/App.jsx
import React, { useState } from "react";
import CitasPage from "./modules/citas/CitasPage";

const App = () => {
  const [pagina, setPagina] = useState("citas");

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>🏥 Sistema de Gestión Hospital San Juan de Dios</h1>

      {/* Menú de navegación */}
      <nav style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setPagina("citas")}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Citas
        </button>
        <button
          onClick={() => setPagina("pacientes")}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Pacientes
        </button>
        <button
          onClick={() => setPagina("usuarios")}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Usuarios
        </button>
      </nav>

      {/* Contenido dinámico */}
      <div>
        {pagina === "citas" && <CitasPage />}
        {pagina === "pacientes" && <h2>Módulo de Pacientes (en construcción)</h2>}
        {pagina === "usuarios" && <h2>Módulo de Usuarios (en construcción)</h2>}
      </div>
    </div>
  );
};

export default App;
