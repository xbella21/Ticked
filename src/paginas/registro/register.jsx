import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Ticket, User } from "lucide-react";
import { Button, Input, Alert } from "../../componentes/ui/index.js";
import { validationUtils } from "../../utilidades/validation.js";
import { ROUTES } from "../../constantes/rutas.js";
import { STORAGE_KEYS } from "../../constantes/app.js";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    confirmPassword: "",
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
    const validation = validationUtils.validateRegisterForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    // Verificar si el usuario ya existe
    if (typeof window !== "undefined") {
      const usuarios = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
      const existingUser = usuarios.find(u => u.email === formData.email);
      
      if (existingUser) {
        setError("Ya existe una cuenta con este email");
        return;
      }
      
      // Crear nuevo usuario
      const newUser = {
        nombre: formData.nombre,
        apellido: formData.apellido,
        email: formData.email,
        password: formData.password,
      };
      
      usuarios.push(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(usuarios));
      
      // Redirigir al login
      window.location.href = ROUTES.LOGIN;
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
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
            ¡Únete a nosotros!
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Crea tu cuenta y accede a eventos exclusivos y experiencias únicas.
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
                <User className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold">Perfil Personalizado</h3>
                <p className="text-blue-200">
                  Guarda tus eventos favoritos y preferencias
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
              Crear Cuenta
            </h2>
            <p className="text-gray-600">
              ¡Únete a Ticked! Completa tus datos para comenzar
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {error && <Alert type="error" message={error} />}
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={formData.nombre}
                onChange={handleChange}
                icon={User}
                error={errors.nombre}
              />
              <Input
                type="text"
                name="apellido"
                placeholder="Apellido"
                value={formData.apellido}
                onChange={handleChange}
                icon={User}
                error={errors.apellido}
              />
            </div>
            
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
            
            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirmar contraseña"
                value={formData.confirmPassword}
                onChange={handleChange}
                icon={Lock}
                error={errors.confirmPassword}
              />
              <button
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-500"
                aria-label="Mostrar confirmación de contraseña"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            
            <Button
              type="submit"
              className="w-full"
              size="lg"
            >
              Crear Cuenta
            </Button>
          </form>
          
          <p className="text-center mt-6 text-base text-blue-600">
            ¿Ya tienes una cuenta?{" "}
            <button
              onClick={() => (window.location.href = ROUTES.LOGIN)}
              className="font-bold hover:underline bg-transparent border-none text-blue-600 cursor-pointer"
            >
              Inicia sesión aquí
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
