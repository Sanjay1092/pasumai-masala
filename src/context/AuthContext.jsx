import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('pasumai_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const login = (email, password) => {
    setAuthError('');
    setAuthSuccess('');

    // Basic email and password check
    if (!email || !password) {
      setAuthError('Please fill in all fields.');
      return false;
    }

    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return false;
    }

    // Mock Login
    const name = email.split('@')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    const mockUser = { name: formattedName, email };
    
    setUser(mockUser);
    localStorage.setItem('pasumai_user', JSON.stringify(mockUser));
    setAuthSuccess('Welcome back, ' + formattedName + '!');
    return true;
  };

  const signup = (name, email, password) => {
    setAuthError('');
    setAuthSuccess('');

    if (!name || !email || !password) {
      setAuthError('All fields are required.');
      return false;
    }

    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return false;
    }

    // Mock Sign up
    const mockUser = { name, email };
    setUser(mockUser);
    localStorage.setItem('pasumai_user', JSON.stringify(mockUser));
    setAuthSuccess('Account created successfully! Welcome to Pasumai Masala.');
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pasumai_user');
    setAuthSuccess('');
    setAuthError('');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        authError,
        authSuccess,
        login,
        signup,
        logout,
        setAuthError,
        setAuthSuccess,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
