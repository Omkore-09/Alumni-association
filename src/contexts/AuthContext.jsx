// contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session storage on load
    const storedUser = sessionStorage.getItem('user');
    const storedToken = sessionStorage.getItem('token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    // Mock login - store in session
    const mockUser = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0],
      role: role || 'STUDENT',
      profileCompleted: false
    };
    
    const mockToken = 'mock-jwt-token-' + Date.now();
    
    sessionStorage.setItem('user', JSON.stringify(mockUser));
    sessionStorage.setItem('token', mockToken);
    setUser(mockUser);
    
    return { success: true, user: mockUser };
  };

  const register = async (userData) => {
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      profileCompleted: false
    };
    
    sessionStorage.setItem('user', JSON.stringify(newUser));
    sessionStorage.setItem('token', 'mock-jwt-token-' + Date.now());
    setUser(newUser);
    
    return { success: true, user: newUser };
  };

  const logout = () => {
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('profile');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);