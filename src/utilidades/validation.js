// Funciones de utilidad para validación
export const validationUtils = {
  // Validación de email
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validación de contraseña
  isValidPassword: (password) => {
    // Al menos 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  },

  // Validación de formulario
  validateLoginForm: (formData) => {
    const errors = {};
    
    if (!formData.email) {
      errors.email = 'El email es requerido';
    } else if (!validationUtils.isValidEmail(formData.email)) {
      errors.email = 'El email no es válido';
    }
    
    if (!formData.password) {
      errors.password = 'La contraseña es requerida';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validación de formulario de registro
  validateRegisterForm: (formData) => {
    const errors = {};
    
    if (!formData.nombre) {
      errors.nombre = 'El nombre es requerido';
    }
    
    if (!formData.apellido) {
      errors.apellido = 'El apellido es requerido';
    }
    
    if (!formData.email) {
      errors.email = 'El email es requerido';
    } else if (!validationUtils.isValidEmail(formData.email)) {
      errors.email = 'El email no es válido';
    }
    
    if (!formData.password) {
      errors.password = 'La contraseña es requerida';
    } else if (!validationUtils.isValidPassword(formData.password)) {
      errors.password = 'La contraseña debe tener al menos 8 caracteres, 1 mayúscula, 1 minúscula y 1 número';
    }
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Las contraseñas no coinciden';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
};
