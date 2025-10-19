import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode'; // You will need to install jwt-decode

const API_URL = 'http://localhost/backend/public'; // Assuming backend is served at this URL

const AuthContext = createContext({
  token: null,
  user: null,
  isLoading: true,
  login: (email, password) => Promise.resolve(),
  register: (email, password) => Promise.resolve(),
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await AsyncStorage.getItem('token');
      if (storedToken) {
        setToken(storedToken);
        axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
        const decoded = jwtDecode(storedToken);
        setUser(decoded.data);
      }
      setIsLoading(false);
    };
    loadToken();
  }, []);

  const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/login.php`, { email, password });
    const { token } = response.data;
    setToken(token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const decoded = jwtDecode(token);
    setUser(decoded.data);
    await AsyncStorage.setItem('token', token);
  };

  const register = async (email, password) => {
    await axios.post(`${API_URL}/register.php`, { email, password });
    // After registration, you might want to automatically log them in or navigate to login
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
    await AsyncStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ token, user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
