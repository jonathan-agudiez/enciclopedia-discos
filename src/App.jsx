import { BrowserRouter } from "react-router-dom";

import Menu from "./components/menu/Menu.jsx";
import Footer from "./components/footer/Footer.jsx";
import Rutas from "./routes/Rutas.jsx";

import ContenedorGeneral from "./components/layout/ContenedorGeneral.jsx";
import Cabecera from "./components/layout/Cabecera.jsx";
import ContenidoPrincipal from "./components/layout/ContenidoPrincipal.jsx";

import ProveedorDiscos from "./context/ProveedorDiscos.jsx";

function App() {
  return (
    <BrowserRouter>
      <ContenedorGeneral>
        <Cabecera>
          <Menu />
        </Cabecera>

        <ContenidoPrincipal>
          <ProveedorDiscos>
            <Rutas />
          </ProveedorDiscos>
        </ContenidoPrincipal>

        <Footer />
      </ContenedorGeneral>
    </BrowserRouter>
  );
}

export default App;
