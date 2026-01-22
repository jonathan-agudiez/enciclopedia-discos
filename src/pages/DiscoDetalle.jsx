import "./discos.css";
import { Link, useNavigate, useParams } from "react-router-dom";

import BotonVolver from "../components/useNavigate/BotonVolver.jsx";
import Cargando from "../components/tools/Cargando.jsx";
import useDiscos from "../hooks/useDiscos.js";

const DiscoDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { discos, cargando, error } = useDiscos();

  const idNumero = Number(id);
  const disco = discos.find((d) => d.id === idNumero);

  if (cargando) {
    return (
      <section className="discosPagina">
        <div className="discosPanel">
          <Cargando texto="Cargando disco..." />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="discosPagina">
        <div className="discosPanel">
          <div className="error-api">{error}</div>
          <button
            className="btn btn-secundario"
            onClick={() => navigate("/listar")}
          >
            Volver al listado
          </button>
        </div>
      </section>
    );
  }

  if (!disco) {
    return (
      <section className="discosPagina">
        <div className="discosPanel">
          <p>No se ha encontrado el disco indicado.</p>
          <button
            className="btn btn-secundario"
            onClick={() => navigate("/listar")}
          >
            Volver al listado
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="discosPagina">
      <div className="discoDetalle">
        <div className="discoDetalleContenido">
          <img
            className="discoDetallePortada"
            src={
              disco.caratula ||
              "https://via.placeholder.com/200x200?text=Sin+carátula"
            }
            alt={disco.nombre}
          />

          <div className="discoDetalleInfo">
            <h1>{disco.nombre}</h1>
            <p>
              <strong>Grupo / Intérprete:</strong> {disco.grupo}
            </p>
            <p>
              <strong>Año de publicación:</strong> {disco.anio}
            </p>
            <p>
              <strong>Género:</strong> {disco.genero}
            </p>
            <p>
              <strong>Localización:</strong> {disco.localizacion}
            </p>
            <p>
              <strong>Prestado:</strong> {disco.prestado ? "Sí" : "No"}
            </p>

            <div style={{ marginTop: 14 }}>
              <Link className="btn-editar" to={`/discos/editar/${disco.id}`}>
                Editar disco
              </Link>
            </div>
          </div>
        </div>
      </div>

      <BotonVolver ruta="/listar" />
    </section>
  );
};

export default DiscoDetalle;
