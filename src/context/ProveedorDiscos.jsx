import React, { useEffect, useState, createContext } from "react";
import useAPI from "../hooks/useAPI.js";

const ContextoDiscos = createContext();

const ProveedorDiscos = ({ children }) => {
  const [discos, setDiscos] = useState([]);

    const API_URL = "http://localhost:3000/discos";

    const { cargando, error, obtener, guardar, editarPUT, editarPATCH, borrar } =
    useAPI();

    const obtenerDiscos = async () => {
    try {
      const datos = await obtener(API_URL);
      setDiscos(datos);
    } catch (error) {
      // El hook useAPI ya guarda el mensaje de error.
    }
  };

    const guardarDisco = async (datos) => {
    try {
      const discoCreado = await guardar(API_URL, datos);
      setDiscos((prev) => [...prev, discoCreado]);
      return discoCreado;
    } catch (error) {
      throw error;
    }
  };

    const borrarDisco = async (id) => {
    try {
      await borrar(`${API_URL}/${id}`);
      setDiscos((prev) => prev.filter((d) => d.id !== id));
    } catch (error) {
      throw error;
    }
  };

    const editarDiscoCompleto = async (id, datos) => {
    try {
      const discoEditado = await editarPUT(`${API_URL}/${id}`, datos);
      setDiscos((prev) => prev.map((d) => (d.id === id ? discoEditado : d)));
      return discoEditado;
    } catch (error) {
      throw error;
    }
  };

    const editarDiscoParcial = async (id, datos) => {
    try {
      const discoEditado = await editarPATCH(`${API_URL}/${id}`, datos);
      setDiscos((prev) => prev.map((d) => (d.id === id ? discoEditado : d)));
      return discoEditado;
    } catch (error) {
      throw error;
    }
  };
  
    // Carga al inicio
    useEffect(() => {
    obtenerDiscos();
  }, []);

  const datosAProveer = {
    discos,
    cargando,
    error,
    obtenerDiscos,
    guardarDisco,
    borrarDisco,
    editarDiscoCompleto,
    editarDiscoParcial,
  };

  return (
    <>
      <ContextoDiscos.Provider value={datosAProveer}>
        {children}
      </ContextoDiscos.Provider>
    </>
  );
};

export default ProveedorDiscos;
export { ContextoDiscos };
