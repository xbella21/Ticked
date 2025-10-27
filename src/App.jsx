import { useState } from "react";
import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./paginas/home.jsx";
import Navbar from "./componentes/layout/Navbar.jsx";
import "./index.css";
import Login from "./paginas/iniciar-sesion/login.jsx";
import Register from "./paginas/registro/register.jsx";
import { ROUTES, HIDDEN_NAVBAR_ROUTES } from "./constantes/rutas.js";

function App() {
  const [count, setCount] = useState(0);
  const location = useLocation();

  // Rutas donde NO queremos mostrar el navbar
  const shouldShowNavbar = !HIDDEN_NAVBAR_ROUTES.includes(location.pathname);

  return (
    <>
      {shouldShowNavbar && <Navbar />}

      <main>
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
