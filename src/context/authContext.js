// src/context/AuthContext.jsx
import { createContext, useState, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const register = async (email, password, username) => {
    try {
      const res = await axios.post("http://localhost:4000/api/register", {
        email,
        password,
        username,
      });
      setUser(res.data.data);
    } catch (err) {
      console.error(err.response?.data?.error || err.message);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        email,
        password,
      });
      setToken(res.data.data.token);
      setUser({ email }); // puedes decodificar el token para más info
    } catch (err) {
      console.error(err.response?.data?.error || err.message);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
