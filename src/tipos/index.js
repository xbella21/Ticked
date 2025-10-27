// Definiciones de tipos para la aplicación

// Tipos de usuario
export const UserTypes = {
  GUEST: 'guest',
  USER: 'user',
  ADMIN: 'admin'
};

// Tipos de evento
export const EventTypes = {
  CONCERT: 'concert',
  THEATER: 'theater',
  SPORTS: 'sports',
  CONFERENCE: 'conference',
  FESTIVAL: 'festival',
  OTHER: 'other'
};

// Estado del ticket
export const TicketStatus = {
  AVAILABLE: 'available',
  SOLD: 'sold',
  RESERVED: 'reserved',
  CANCELLED: 'cancelled'
};

// Tipos de validación de formulario
export const ValidationTypes = {
  REQUIRED: 'required',
  EMAIL: 'email',
  PASSWORD: 'password',
  MIN_LENGTH: 'minLength',
  MAX_LENGTH: 'maxLength',
  MATCH: 'match'
};
