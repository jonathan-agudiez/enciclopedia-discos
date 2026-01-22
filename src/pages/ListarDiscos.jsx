import "./discos.css";
import ListadoDiscos from "./ListadoDiscos.jsx";

const ListarDiscos = () => {
  return (
    <section className="discosPagina">
      <div className="discosPanel">
        <h1>Listado de discos</h1>
        <ListadoDiscos />
      </div>
    </section>
  );
};

export default ListarDiscos;
