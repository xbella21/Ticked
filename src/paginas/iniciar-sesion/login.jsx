import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Ticket } from "lucide-react";
import { Button, Input, Alert } from "../../componentes/ui/index.js";
import { authUtils } from "../../utilidades/auth.js";
import { validationUtils } from "../../utilidades/validation.js";
import { ROUTES } from "../../constantes/rutas.js";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    setError("");
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar formulario
    const validation = validationUtils.validateLoginForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    // Intentar iniciar sesión
    const success = authUtils.login(formData.email, formData.password);
    if (success) {
      window.location.href = ROUTES.HOME;
    } else {
      setError("Email o contraseña incorrectos");
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex w-full min-h-screen bg-gradient-to-r from-blue-600 to-indigo-500 font-sans overflow-hidden">
      {/* Panel izquierdo con imagen de fondo */}
      <div className="flex-1 flex flex-col justify-center items-end px-8 py-16 text-white relative min-w-[350px]">
        <div className="relative z-10 w-full max-w-md">
          <div className="flex items-center gap-3 mb-12">
            <Ticket className="h-10 w-10" />
            <span className="text-3xl font-bold">Ticked</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            ¡Bienvenido de nuevo!
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Accede a los mejores eventos y experiencias únicas.
          </p>
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <Ticket className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Eventos Exclusivos</h3>
                <p className="text-blue-200">
                  Accede a preventas y eventos VIP
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Notificaciones</h3>
                <p className="text-blue-200">
                  Mantente informado de tus eventos favoritos
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Elementos decorativos */}
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500 rounded-full opacity-20"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500 rounded-full opacity-20"></div>
      </div>

      {/* Panel derecho con formulario */}
      <div className="flex-1 flex items-center justify-center px-8 py-16 bg-white">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-10 border border-blue-100">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-2 leading-tight">
              Iniciar Sesión
            </h2>
            <p className="text-gray-600">
              ¡Bienvenido de nuevo! Por favor ingresa tus datos
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {error && <Alert type="error" message={error} />}
            
            <Input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              icon={Mail}
              error={errors.email}
            />
            
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Contraseña"
                value={formData.password}
                onChange={handleChange}
                icon={Lock}
                error={errors.password}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-500"
                aria-label="Mostrar contraseña"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            <div className="flex items-center justify-between mb-2 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-600" />
                <span>Recordarme</span>
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <Button
              type="submit"
              className="w-full"
              size="lg"
            >
              Iniciar Sesión
            </Button>
          </form>
          <p className="text-center mt-6 text-base text-blue-600">
            ¿No tienes una cuenta?{" "}
            <button
              onClick={() => (window.location.href = ROUTES.REGISTER)}
              className="font-bold hover:underline bg-transparent border-none text-blue-600 cursor-pointer"
            >
              Regístrate aquí
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
