import { useState } from "react";
import { Menu, X, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constantes/rutas.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav
      className="w-full bg-gray-300 fixed top-0 left-0 z-50 py-1"
      style={{ fontFamily: "Roboto, Arial, sans-serif", fontSize: "1rem" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between m-0">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-black">
          <img src="/logo.jpg" alt="Logo" width={38} height={38} />
          <span className="border-l-4 p-2">Ticked</span>
        </div>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Servicio</li>
          <li className="hover:text-blue-600 cursor-pointer">Como Funciona</li>
          <li className="hover:text-blue-600 cursor-pointer">Contacto</li>
        </ul>

        {/* Botones (desktop) */}
        <div className="hidden md:flex gap-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate(ROUTES.LOGIN);
            }}
            className="nav-button"
            style={{ boxShadow: "none" }}
          >
            Ingresar
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate(ROUTES.REGISTER);
            }}
            className="nav-button"
            style={{ boxShadow: "none" }}
          >
            Registrarse
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700"
          aria-label="Abrir menú"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden bg-white shadow-md border-t">
          <ul className="flex flex-col text-gray-700 font-medium p-4 gap-4">
            <li className="hover:text-blue-600 cursor-pointer">
              Como Funciona
            </li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate(ROUTES.LOGIN);
              }}
              className="nav-button nav-button-mobile text-blue-600 font-semibold py-2 px-4 rounded text-center border border-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
              style={{ boxShadow: "none" }}
            >
              Ingresar
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate(ROUTES.REGISTER);
              }}
              className="nav-button nav-button-mobile text-blue-600 font-semibold py-2 px-4 rounded text-center border border-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
              style={{ boxShadow: "none" }}
            >
              Registrarse
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
}
