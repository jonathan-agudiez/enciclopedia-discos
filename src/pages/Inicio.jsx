import "./inicio.css";
import { Link } from "react-router-dom";

const Inicio = () => {
  return (
    <section className="page">
      <div className="hero">
        <h1>Mi colección de discos</h1>
        <p>
          Aplicación en React para gestionar tu colección: insertar nuevos discos,
          listarlos, filtrarlos y ver su información completa. Los datos se
          guardan en localStorage.
        </p>

        <div className="actions">
          <Link to="/insertar">
            <button className="btn">Insertar disco</button>
          </Link>
          <Link to="/listar">
            <button className="btn btn-secundario">Ver listado</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Inicio;
