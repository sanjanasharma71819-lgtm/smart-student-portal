import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// Get API URL from env or fallback
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Set credentials to true globally for cookies
axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync Axios headers with token
  const setAuthHeader = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
    }
  };

  // Check auth status on load
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        setAuthHeader(token);
        try {
          const response = await axios.get(`${API_URL}/auth/profile`);
          if (response.data.success) {
            setUser(response.data.user);
          } else {
            setAuthHeader(null);
          }
        } catch (err) {
          console.error('Session validation failed:', err.message);
          setAuthHeader(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Register User
  const register = async (name, email, phone, password, confirmPassword, course) => {
    setError(null);
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        phone,
        password,
        confirmPassword,
        course,
      });

      if (response.data.success) {
        const { user: registeredUser, token } = response.data;
        setUser(registeredUser);
        setAuthHeader(token);
        setLoading(false);
        return { success: true };
      }
    } catch (err) {
      setLoading(false);
      const errMsg = err.response?.data?.message || err.response?.data?.errors
        ? Object.values(err.response.data.errors).join(', ')
        : 'Registration failed';
      setError(errMsg);
      return { success: false, message: errMsg, errors: err.response?.data?.errors };
    }
  };

  // Login User
  const login = async (email, password) => {
    setError(null);
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      if (response.data.success) {
        const { user: loggedUser, token } = response.data;
        setUser(loggedUser);
        setAuthHeader(token);
        setLoading(false);
        return { success: true };
      }
    } catch (err) {
      setLoading(false);
      const errMsg = err.response?.data?.message || 'Invalid email or password';
      setError(errMsg);
      return { success: false, message: errMsg };
    }
  };

  // Logout User
  const logout = async () => {
    setLoading(true);
    try {
      await axios.post(`${API_URL}/auth/logout`);
    } catch (err) {
      console.error('Logout API warning:', err.message);
    } finally {
      setUser(null);
      setAuthHeader(null);
      setLoading(false);
    }
  };

  // Update Profile
  const updateProfile = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${API_URL}/auth/profile`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setUser(response.data.user);
        setLoading(false);
        return { success: true };
      }
    } catch (err) {
      setLoading(false);
      const errMsg = err.response?.data?.message || 'Profile update failed';
      setError(errMsg);
      return { success: false, message: errMsg, errors: err.response?.data?.errors };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        updateProfile,
        setError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
