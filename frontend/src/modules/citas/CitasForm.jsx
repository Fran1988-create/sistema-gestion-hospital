import React, { useState } from "react";

const CitasForm = ({ onAgregar }) => {
  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");
  const [fecha, setFecha] = useState("");

  // 👉 Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!paciente || !medico || !fecha) {
      alert("Por favor complete todos los campos");
      return;
    }

    // Crear objeto cita
    const nuevaCita = { paciente, medico, fecha };

    // Pasar cita al componente padre
    onAgregar(nuevaCita);

    // Limpiar formulario
    setPaciente("");
    setMedico("");
    setFecha("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Registrar Cita</h2>
      <input
        type="text"
        placeholder="Nombre del paciente"
        value={paciente}
        onChange={(e) => setPaciente(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        placeholder="Nombre del médico"
        value={medico}
        onChange={(e) => setMedico(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button type="submit">Agregar</button>
    </form>
  );
};

export default CitasForm;
