import { STORAGE_KEYS } from '../constantes/app.js';

// Servicio de autenticación
export const authService = {
  // Registrar un nuevo usuario
  register: async (userData) => {
    try {
      if (typeof window === 'undefined') {
        throw new Error('localStorage not available');
      }
      
      const usuarios = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
      const existingUser = usuarios.find(u => u.email === userData.email);
      
      if (existingUser) {
        throw new Error('Ya existe una cuenta con este email');
      }
      
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      usuarios.push(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(usuarios));
      
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Iniciar sesión de usuario
  login: async (email, password) => {
    try {
      if (typeof window === 'undefined') {
        throw new Error('localStorage not available');
      }
      
      const usuarios = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
      const usuario = usuarios.find(
        (u) => u.email === email && u.password === password
      );
      
      if (!usuario) {
        throw new Error('Email o contraseña incorrectos');
      }
      
      const currentUser = {
        id: usuario.id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
      };
      
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
      
      return { success: true, user: currentUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Cerrar sesión de usuario
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  // Obtener usuario actual
  getCurrentUser: () => {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  // Verificar si el usuario está autenticado
  isAuthenticated: () => {
    return authService.getCurrentUser() !== null;
  }
};
