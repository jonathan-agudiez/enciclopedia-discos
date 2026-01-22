import "./discos.css";
import { useParams } from "react-router-dom";

import FormularioDisco from "./FormularioDisco.jsx";
import Cargando from "../components/tools/Cargando.jsx";
import useDiscos from "../hooks/useDiscos.js";

const EditarDisco = () => {
  const { id } = useParams();
  const { discos, cargando } = useDiscos();

  const idNumero = Number(id);
  const disco = discos.find((d) => d.id === idNumero);

  return (
    <section className="discosPagina">
      <div className="discosPanel">
        <h1>Editar disco</h1>

        {cargando && <Cargando texto="Cargando disco..." />}

        {!cargando && !disco && (
          <div className="error-api">No se ha encontrado el disco indicado.</div>
        )}

        {!cargando && disco && (
          <FormularioDisco modo="editar" discoInicial={disco} />
        )}
      </div>
    </section>
  );
};

export default EditarDisco;
