/**
 * Auth Context
 * Provides user authentication state and actions to the entire app
 * Persists login state using localStorage
 */

import { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // True while checking stored token

  // On app load, check if a token is stored and validate it
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          // Verify token is still valid by fetching current user
          const res = await api.get("/auth/me");
          setUser(res.data.user);
        } catch {
          // Token is invalid or expired — clear it
          localStorage.removeItem("token");
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Save token and user after login/register
  const login = (token, userData) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

  // Clear token and user on logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access to auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
