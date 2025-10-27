// Constantes de la aplicación
export const APP_NAME = 'Ticked';
export const APP_DESCRIPTION = 'Tu plataforma de venta de boletos para eventos';

// Claves de localStorage
export const STORAGE_KEYS = {
  USERS: 'usuarios',
  CURRENT_USER: 'usuarioActual',
  THEME: 'theme',
  LANGUAGE: 'language'
};

// Endpoints de API (cuando agregues un backend)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout'
  },
  USERS: {
    PROFILE: '/api/users/profile',
    UPDATE: '/api/users/update'
  },
  EVENTS: {
    LIST: '/api/events',
    DETAIL: '/api/events/:id',
    CREATE: '/api/events'
  }
};
