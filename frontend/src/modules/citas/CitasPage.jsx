// src/modules/citas/CitasPage.jsx
import React, { useState } from "react";
import CitasList from "./CitasList";
import CitasForm from "./CitasForm"; // 👈 Importamos el formulario

const CitasPage = () => {
  const [citas, setCitas] = useState([]);

  // 👉 Función para agregar cita
  const agregarCita = (cita) => {
    setCitas([...citas, cita]);
  };

  // 👉 Función para eliminar cita por índice
  const eliminarCita = (index) => {
    const nuevasCitas = citas.filter((_, i) => i !== index);
    setCitas(nuevasCitas);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        📅 Gestión de Citas Médicas
      </h2>

      {/* Formulario separado en su propio componente */}
      <CitasForm onAgregar={agregarCita} />

      {/* Lista de citas */}
      <CitasList citas={citas} onEliminar={eliminarCita} />
    </div>
  );
};

export default CitasPage;


