import { useState, useEffect } from 'react';
import { authUtils } from '../utils/auth.js';

// Hook personalizado para autenticación
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = authUtils.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    const success = authUtils.login(email, password);
    if (success) {
      setUser(authUtils.getCurrentUser());
    }
    return success;
  };

  const logout = () => {
    authUtils.logout();
    setUser(null);
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout
  };
};
