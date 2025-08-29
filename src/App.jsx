import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Layout from "./Components/Layout";
import Investigadores from "./Components/Investigadores";
import InvestigadorDetalle from "./Components/InvestigadorDetalle";
import GruposInvestigacion from "./Components/GruposInvestigacion";
import InvestigadoresporGrupo from "./Components/InvestigadoresporGrupo";
import Publicaciones from "./Components/Publicaciones";
import Ingenieria from "./Components/Ingenieria";
import Reglamento from "./Components/Reglamento";
import Calendario from "./Components/Calendario";
import ProgramasAcademicos from "./Components/ProgramasAcademicos";

//const MaestriaIngenieria = () => <h2>Maestría en Ingeniería</h2>;
//const ProgramasAcademicos = () => <h2>Programas Académicos</h2>;
//const Calendario = () => <h2>Calendario Escolar</h2>;
//const Reglamento = () => <h2>Reglamento</h2>;

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/grupos-investigacion"
            element={<GruposInvestigacion />}
          />
          <Route
            path="/grupos-investigacion/:id"
            element={<InvestigadoresporGrupo />}
          />
          <Route path="/investigadores" element={<Investigadores />} />
          <Route path="/investigadores/:id" element={<InvestigadorDetalle />} />
          <Route path="/publicaciones" element={<Publicaciones />} />
          <Route path="/maestria-ingenieria" element={<Ingenieria />} />
          <Route
            path="/programas-academicos"
            element={<ProgramasAcademicos />}
          />
          <Route path="/calendario-escolar" element={<Calendario />} />
          <Route path="/reglamento" element={<Reglamento />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
