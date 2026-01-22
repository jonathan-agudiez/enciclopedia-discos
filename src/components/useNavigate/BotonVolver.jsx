import React from "react";
import { useNavigate } from "react-router-dom";
import "./botonVolver.css";

/*
  Componente BotonVolver
  ----------------------
  - Muestra un botón circular con una flecha.
  - Al hacer click navega a la ruta indicada en la prop "ruta".
  - Usa useNavigate() para NO recargar la aplicación entera.
*/

/* Ruta "/" por defecto. */
function BotonVolver({ ruta = "/" }) {
  const navigate = useNavigate();

return (
  <button className="botonVolver" onClick={() => navigate(ruta)}>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.8"
      stroke="currentColor"
      className="iconoVolver"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
      />
    </svg>
  </button>
);

}

export default BotonVolver;
