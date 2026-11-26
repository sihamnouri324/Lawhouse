import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

function normalizeError(error) {
  return error?.response?.data?.message || error?.message || 'Erreur serveur';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('lawhouse_token'));

  useEffect(() => {
    const savedUser = localStorage.getItem('lawhouse_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (token) {
      api.get('/me').then(res => {
        const current = res.data.user;
        setUser(current);
        localStorage.setItem('lawhouse_user', JSON.stringify(current));
      }).catch(() => logout());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSession = ({ user: nextUser, token: nextToken }) => {
    localStorage.setItem('lawhouse_user', JSON.stringify(nextUser));
    localStorage.setItem('lawhouse_token', nextToken);
    setUser(nextUser);
    setToken(nextToken);
    return nextUser;
  };

  const login = async ({ email, password }) => {
    try {
      const { data } = await api.post('/login', { email, password });
      return saveSession(data);
    } catch (error) {
      throw new Error(normalizeError(error));
    }
  };

  const register = async ({ name, email, password, confirmPassword, role = 'client' }) => {
    try {
      const { data } = await api.post('/register', {
        name,
        email,
        password,
        password_confirmation: confirmPassword,
        role,
      });
      return saveSession(data);
    } catch (error) {
      throw new Error(normalizeError(error));
    }
  };

  const resetPassword = async ({ email, password, confirmPassword }) => {
    try {
      await api.post('/forgot-password', {
        email,
        password,
        password_confirmation: confirmPassword,
      });
      return true;
    } catch (error) {
      throw new Error(normalizeError(error));
    }
  };

  const logout = async () => {
    try { if (localStorage.getItem('lawhouse_token')) await api.post('/logout'); } catch (_) {}
    localStorage.removeItem('lawhouse_user');
    localStorage.removeItem('lawhouse_token');
    setUser(null);
    setToken(null);
  };

  return <AuthContext.Provider value={{ user, token, isAuthenticated: Boolean(user && token), login, register, resetPassword, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { const c = useContext(AuthContext); if (!c) throw new Error('useAuth must be used inside AuthProvider'); return c; }
