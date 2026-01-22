import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./discos.css";

import MensajesError from "./MensajesError.jsx";
import useDiscos from "../hooks/useDiscos.js";

/* ===================== */
/* LÓGICA DE VALIDACIÓN  */
/* ===================== */

const validarNombre = (valor) =>
  /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ0-9][A-Za-zÁÉÍÓÚÜáéíóúüÑñ0-9\s\-\.'’&/]{2,}$/.test(
    valor
  );

const validarGrupo = (valor) =>
  /^(?:[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ]{3,}|[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ]{2,}(?:\s+[A-Za-zÁÉÍÓÚáéíóúÑñ]{2,})+)$/.test(
    valor
  );

const validarAnio = (valor) => /^[0-9]{4}$/.test(valor);

const validarSelect = (valor) => valor !== "";

const validarLocalizacion = (valor) => /^ES-[\d]{3}[A-Z]{2}$/.test(valor);

const obtenerEstadoValidacion = (datos) => {
  return {
    nombre: validarNombre(datos.nombre),
    grupo: validarGrupo(datos.grupo),
    anio: validarAnio(datos.anio),
    genero: validarSelect(datos.genero),
    localizacion: validarLocalizacion(datos.localizacion),
  };
};

const validarFormulario = (estado) => {
  return (
    estado.nombre &&
    estado.grupo &&
    estado.anio &&
    estado.genero &&
    estado.localizacion
  );
};

const obtenerMensajesError = (estado) => {
  let mensajes = [];

  if (!estado.nombre) {
    mensajes = [
      ...mensajes,
      "El nombre del disco debe tener al menos 5 caracteres.",
    ];
  }
  if (!estado.grupo) {
    mensajes = [...mensajes, "El grupo debe tener al menos 5 caracteres."];
  }
  if (!estado.anio) {
    mensajes = [...mensajes, "El año de publicación debe tener 4 dígitos."];
  }
  if (!estado.genero) {
    mensajes = [...mensajes, "Selecciona un tipo de música."];
  }
  if (!estado.localizacion) {
    mensajes = [...mensajes, "Formato obligatorio: ES-001AA."];
  }

  return mensajes;
};

const FormularioDisco = ({ modo, discoInicial }) => {
  const navigate = useNavigate();

  const { guardarDisco, editarDiscoCompleto, cargando, error } = useDiscos();

  const [formulario, setFormulario] = useState({
    nombre: "",
    caratula: "",
    grupo: "",
    anio: "",
    genero: "",
    localizacion: "",
    prestado: false,
  });

  const [estadoValidacion, setEstadoValidacion] = useState({
    nombre: true,
    grupo: true,
    anio: true,
    genero: true,
    localizacion: true,
  });

  const [mensajesError, setMensajesError] = useState([]);
  const [mensajeExito, setMensajeExito] = useState(false);

  const inputNombreRef = useRef(null);

    useEffect(() => {
    if (modo === "editar" && discoInicial) {
      setFormulario({
        nombre: discoInicial.nombre || "",
        caratula: discoInicial.caratula || "",
        grupo: discoInicial.grupo || "",
        anio: discoInicial.anio || "",
        genero: discoInicial.genero || "",
        localizacion: discoInicial.localizacion || "",
        prestado: discoInicial.prestado === true,
      });

      const nuevoEstado = obtenerEstadoValidacion({
        nombre: discoInicial.nombre || "",
        caratula: discoInicial.caratula || "",
        grupo: discoInicial.grupo || "",
        anio: discoInicial.anio || "",
        genero: discoInicial.genero || "",
        localizacion: discoInicial.localizacion || "",
        prestado: discoInicial.prestado === true,
      });

      setEstadoValidacion(nuevoEstado);
      setMensajesError(obtenerMensajesError(nuevoEstado));
    }
  }, [modo, discoInicial]);

  useEffect(() => {
    if (inputNombreRef.current) {
      inputNombreRef.current.focus();
    }
  }, []);

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    const nuevoValor = type === "checkbox" ? checked : value;

    const nuevoFormulario = { ...formulario, [name]: nuevoValor };
    setFormulario(nuevoFormulario);

    const nuevoEstado = obtenerEstadoValidacion(nuevoFormulario);
    setEstadoValidacion(nuevoEstado);

    const nuevosMensajes = obtenerMensajesError(nuevoEstado);
    setMensajesError(nuevosMensajes);

    setMensajeExito(false);
  };

  const obtenerClaseCampo = (nombreCampo) => {
    return estadoValidacion[nombreCampo]
      ? "inputTexto"
      : "inputTexto campo-error";
  };

  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      caratula: "",
      grupo: "",
      anio: "",
      genero: "",
      localizacion: "",
      prestado: false,
    });

    setEstadoValidacion({
      nombre: true,
      grupo: true,
      anio: true,
      genero: true,
      localizacion: true,
    });

    setMensajesError([]);
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();

    const estado = obtenerEstadoValidacion(formulario);
    const esValido = validarFormulario(estado);

    setEstadoValidacion(estado);
    const mensajes = obtenerMensajesError(estado);
    setMensajesError(mensajes);

    if (!esValido) {
      setMensajeExito(false);
      return;
    }

    const datos = {
      nombre: formulario.nombre,
      caratula: formulario.caratula,
      grupo: formulario.grupo,
      anio: formulario.anio,
      genero: formulario.genero,
      localizacion: formulario.localizacion,
      prestado: formulario.prestado === true,
    };

    try {
      // 1 -> Se decide la acción según el modo.
      if (modo === "editar" && discoInicial) {
        await editarDiscoCompleto(discoInicial.id, { id: discoInicial.id, ...datos });
      } else {
        await guardarDisco(datos);
      }

      // 2 -> Feedback al usuario.
      setMensajeExito(true);

      // 3 -> En creación se limpia el formulario.
      if (modo !== "editar") {
        limpiarFormulario();
      }
    } catch (error) {
      // El hook useAPI controla el mensaje. Aquí solo evitamos el éxito.
      setMensajeExito(false);
    }
  };

  const irAListado = () => {
    navigate("/listar");
  };

  const tituloBoton = modo === "editar" ? "Guardar cambios" : "Guardar";

  return (
    <div className="formularioDiscoWrapper">
      <form id="formDisco" className="formularioDisco" onSubmit={manejarSubmit}>
        <fieldset>
          <div className="campo">
            <label htmlFor="nombre">Nombre del disco *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              ref={inputNombreRef}
              className={obtenerClaseCampo("nombre")}
              value={formulario.nombre}
              onChange={manejarCambio}
            />
          </div>

          <div className="campo">
            <label htmlFor="caratula">Carátula (URL)</label>
            <input
              type="url"
              id="caratula"
              name="caratula"
              placeholder="https://ejemplo.com/portada.jpg"
              className="inputTexto"
              value={formulario.caratula}
              onChange={manejarCambio}
            />
          </div>

          <div className="campo">
            <label htmlFor="grupo">Grupo / Intérprete *</label>
            <input
              type="text"
              id="grupo"
              name="grupo"
              className={obtenerClaseCampo("grupo")}
              value={formulario.grupo}
              onChange={manejarCambio}
            />
          </div>

          <div className="fila">
            <div className="campo">
              <label htmlFor="anio">Año de publicación *</label>
              <input
                type="number"
                id="anio"
                name="anio"
                className={obtenerClaseCampo("anio")}
                value={formulario.anio}
                onChange={manejarCambio}
                inputMode="numeric"
                min="1900"
                max="2099"
              />
            </div>

            <div className="campo">
              <label htmlFor="genero">Género *</label>
              <select
                id="genero"
                name="genero"
                className={obtenerClaseCampo("genero")}
                value={formulario.genero}
                onChange={manejarCambio}
              >
                <option value="">Selecciona</option>
                <option value="Rock">Rock</option>
                <option value="Pop">Pop</option>
                <option value="Jazz">Jazz</option>
                <option value="Metal">Metal</option>
                <option value="Clásica">Clásica</option>
                <option value="Electrónica">Electrónica</option>
              </select>
            </div>
          </div>

          <div className="fila fila-final">
            <div className="campo">
              <label htmlFor="localizacion">Localización (ES-001AA) *</label>
              <input
                type="text"
                id="localizacion"
                name="localizacion"
                placeholder="ES-001AA"
                className={obtenerClaseCampo("localizacion")}
                value={formulario.localizacion}
                onChange={manejarCambio}
              />
            </div>

            <div className="checkbox-linea">
              <input
                type="checkbox"
                id="prestado"
                name="prestado"
                checked={formulario.prestado}
                onChange={manejarCambio}
              />
              <label htmlFor="prestado">Prestado</label>
            </div>
          </div>
        </fieldset>

        <MensajesError mensajes={mensajesError} />

        {error && <div className="error-api">{error}</div>}

        <div className="botones-form">
          <button type="submit" className="btn btn-primario" disabled={cargando}>
            {tituloBoton}
          </button>

          <button
            type="button"
            className="btn btn-secundario"
            onClick={irAListado}
          >
            Ver listado
          </button>

          <div className={mensajeExito ? "mensaje-exito" : "mensaje-exito oculto"}>
            {modo === "editar"
              ? "Disco actualizado correctamente"
              : "Disco guardado correctamente"}
          </div>
        </div>
      </form>
    </div>
  );
};

export default FormularioDisco;
