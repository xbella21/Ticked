import { STORAGE_KEYS } from '../constantes/app.js';

// Funciones de utilidad para autenticación
export const authUtils = {
  // Obtener usuario actual del localStorage
  getCurrentUser: () => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  // Establecer usuario actual en localStorage
  setCurrentUser: (user) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  },

  // Eliminar usuario actual de localStorage
  removeCurrentUser: () => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  // Verificar si el usuario está autenticado
  isAuthenticated: () => {
    return authUtils.getCurrentUser() !== null;
  },

  // Iniciar sesión de usuario
  login: (email, password) => {
    if (typeof window === 'undefined') return false;
    
    const usuarios = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const usuario = usuarios.find(
      (u) => u.email === email && u.password === password
    );
    
    if (usuario) {
      authUtils.setCurrentUser({
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
      });
      return true;
    }
    return false;
  },

  // Cerrar sesión de usuario
  logout: () => {
    authUtils.removeCurrentUser();
    window.location.href = '/';
  }
};
