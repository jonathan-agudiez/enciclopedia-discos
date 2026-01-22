import { Link, useLocation } from "react-router-dom";
import "./menu.css";

const Menu = () => {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-titulo">Mi colección de discos</div>

        <nav className="navbar-links">
          <Link
            to="/"
            className={location.pathname === "/" ? "navlink active" : "navlink"}
          >
            Inicio
          </Link>

          <Link
            to="/insertar"
            className={
              location.pathname === "/insertar" ? "navlink active" : "navlink"
            }
          >
            Insertar disco
          </Link>

          <Link
            to="/listar"
            className={
              location.pathname.startsWith("/listar") ||
              location.pathname.startsWith("/discos")
                ? "navlink active"
                : "navlink"
            }
          >
            Listar disco
          </Link>
        </nav>

        <div className="navbar-derecho"></div>
      </div>
    </header>
  );
};

export default Menu;
