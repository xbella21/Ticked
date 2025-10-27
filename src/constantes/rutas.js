// Constantes de rutas de la aplicación
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/registro',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  EVENTS: '/events',
  TICKETS: '/tickets'
};

// Rutas donde se debe ocultar el navbar
export const HIDDEN_NAVBAR_ROUTES = [
  ROUTES.LOGIN,
  ROUTES.REGISTER
];
