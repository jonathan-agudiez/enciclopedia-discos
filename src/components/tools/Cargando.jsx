import React from "react";
import "./cargando.css";

const Cargando = ({ texto }) => {
  return (
    <div className="cargando">
      <div className="cargando-spinner" />
      <div className="cargando-texto">{texto ? texto : "Cargando..."}</div>
    </div>
  );
};

export default Cargando;
