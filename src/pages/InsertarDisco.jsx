import "./discos.css";
import FormularioDisco from "./FormularioDisco.jsx";

const InsertarDisco = () => {
  return (
    <section className="discosPagina">
      <div className="discosPanel">
        <h1>Insertar disco</h1>
        <FormularioDisco modo="crear" />
      </div>
    </section>
  );
};

export default InsertarDisco;
