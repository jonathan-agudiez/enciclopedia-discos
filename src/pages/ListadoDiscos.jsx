import { useState } from "react";
import { Link } from "react-router-dom";
import "./discos.css";

import useDiscos from "../hooks/useDiscos.js";
import Cargando from "../components/tools/Cargando.jsx";

const ListadoDiscos = () => {
  const [textoBuscador, setTextoBuscador] = useState("");
  const [terminoFiltro, setTerminoFiltro] = useState("");

  const { discos, cargando, error, borrarDisco } = useDiscos();

  const manejarCambioBuscador = (e) => {
    setTextoBuscador(e.target.value);
  };

  const manejarBuscar = () => {
    const termino = textoBuscador.trim().toLowerCase();
    setTerminoFiltro(termino);
  };

  const manejarLimpiar = () => {
    setTextoBuscador("");
    setTerminoFiltro("");
  };

  const manejarKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      manejarBuscar();
    }
  };

  const discosFiltrados =
    terminoFiltro === ""
      ? discos
      : discos.filter((disco) => {
          const nombre = disco.nombre.toLowerCase();
          const grupo = disco.grupo.toLowerCase();
          return (
            nombre.includes(terminoFiltro) || grupo.includes(terminoFiltro)
          );
        });

  const manejarEliminar = async (idDisco) => {
    const disco = discos.find((d) => d.id === idDisco);

    if (!disco) return;

    const confirmado = window.confirm(
      `¿Estás segur@ de que quieres eliminar "${disco.nombre}" de la colección?`
    );

    if (!confirmado) return;

    try {
      await borrarDisco(idDisco);
    } catch (error) {
      // El mensaje se muestra desde el estado error del hook useAPI.
    }
  };

  const hayDiscos = discos.length > 0;

  return (
    <div className="listadoWrapper">
      <div className="buscador">
        <div className="buscador-input-wrapper">
          <input
            type="text"
            id="buscador"
            placeholder="Buscar por nombre o grupo..."
            className="inputTexto"
            value={textoBuscador}
            onChange={manejarCambioBuscador}
            onKeyDown={manejarKeyDown}
          />
        </div>

        <button
          type="button"
          className="btn btn-secundario"
          onClick={manejarBuscar}
        >
          Buscar
        </button>

        <button
          type="button"
          className="btn btn-terciario"
          onClick={manejarLimpiar}
        >
          Limpiar
        </button>
      </div>

      {cargando && <Cargando texto="Cargando discos desde la API..." />}

      {error && <div className="error-api">{error}</div>}

      {!cargando && !hayDiscos && (
        <div id="listado-vacio">No hay discos en la colección todavía.</div>
      )}

      <div className="grid-discos">
        {discosFiltrados.length === 0 && hayDiscos && (
          <p>No hay discos que coincidan con la búsqueda.</p>
        )}

        {discosFiltrados.map((disco) => (
          <article key={disco.id} className="tarjeta-disco">
            <Link to={`/discos/${disco.id}`} className="tarjeta-link">
              <img
                src={
                  disco.caratula ||
                  "https://via.placeholder.com/150x150?text=Sin+carátula"
                }
                alt={disco.nombre}
              />
              <div className="tarjeta-cuerpo">
                <div className="titulo-disco">{disco.nombre}</div>
                <div className="grupo-disco">{disco.grupo}</div>

                <div className="etiquetas">
                  <span className="etiqueta">{disco.genero}</span>
                  <span className="etiqueta">Año: {disco.anio}</span>
                  <span className="etiqueta">{disco.localizacion}</span>
                  {disco.prestado && (
                    <span className="etiqueta-prestado">Prestado</span>
                  )}
                </div>
              </div>
            </Link>

            <div className="tarjeta-footer">

              <div className="tarjeta-acciones">
                <Link className="btn-editar" to={`/discos/editar/${disco.id}`}>
                  Editar
                </Link>

                <button
                  type="button"
                  className="btn-eliminar"
                  onClick={() => manejarEliminar(disco.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ListadoDiscos;
