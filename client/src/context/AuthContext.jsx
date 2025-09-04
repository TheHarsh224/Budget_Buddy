import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function bootstrap() {
      try {
        if (token) {
          // Optionally fetch profile if backend has it; for now just set dummy user
          setUser({ id: 'self' });
        }
      } finally {
        setLoading(false);
      }
    }
    bootstrap();
  }, [token]);

  const value = useMemo(() => ({
    token,
    user,
    loading,
    login: (newToken) => {
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser({ id: 'self' });
    },
    logout: () => {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    }
  }), [token, user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}


