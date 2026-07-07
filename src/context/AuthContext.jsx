import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if admin is logged in on page load
  useEffect(() => {
    const verifyAdminToken = async () => {
      const token = localStorage.getItem('adminToken');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setAdmin(res.data);
        } catch (error) {
          console.error('Session expired or token invalid');
          localStorage.removeItem('adminToken');
          setAdmin(null);
        }
      }
      setLoading(false);
    };

    verifyAdminToken();
  }, []);

  // Login handler
  const login = async (username, password) => {
    try {
      const res = await api.post('/auth/login', { username, password });
      const { token, ...adminData } = res.data;
      localStorage.setItem('adminToken', token);
      setAdmin(adminData);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      return { success: false, message };
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
  };

  const value = {
    admin,
    loading,
    login,
    logout,
    isAuthenticated: !!admin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
