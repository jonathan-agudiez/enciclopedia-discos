import { Routes, Route } from "react-router-dom";

import Inicio from "../pages/Inicio.jsx";
import InsertarDisco from "../pages/InsertarDisco.jsx";
import ListarDiscos from "../pages/ListarDiscos.jsx";
import DiscoDetalle from "../pages/DiscoDetalle.jsx";
import EditarDisco from "../pages/EditarDisco.jsx";
import Error from "../pages/Error.jsx";

const Rutas = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />

      <Route path="/insertar" element={<InsertarDisco />} />
      <Route path="/listar" element={<ListarDiscos />} />

      <Route path="/discos/:id" element={<DiscoDetalle />} />
      <Route path="/discos/editar/:id" element={<EditarDisco />} />

      <Route path="*" element={<Error />} />
    </Routes>
  );
};

export default Rutas;
