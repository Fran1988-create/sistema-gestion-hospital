// src/modules/citas/CitasList.jsx
import React from "react";

const CitasList = ({ citas, onEliminar }) => {
  return (
    <div>
      <h3 style={{ marginBottom: "10px" }}>Lista de Citas</h3>
      {citas.length === 0 ? (
        <p style={{ textAlign: "center" }}>⚠️ No hay citas registradas.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "10px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#007bff", color: "white" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Paciente
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Médico
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Fecha
              </th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                Acción
              </th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita, index) => (
              <tr key={index}>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {cita.paciente}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {cita.medico}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {cita.fecha}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  <button
                    onClick={() => onEliminar(index)}
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    ❌ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CitasList;
