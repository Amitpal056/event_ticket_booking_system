import React, { createContext, useContext, useState } from "react";
import { useEffect } from "react";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await fetch("http://localhost:3000/logout", {
        credentials: "include",
        method: "POST",
      });
      setUser(null);
    } finally {
      setUser(null);
    }
  }
    /*const checkAuth = async () => {
      try {
        const response = await fetch("http://localhost:3000/auth/me", {
          method: "GET",
          credentials: "include",
        });

        const data = await response.json();
        if (!data.success) {
          setUser(null);
          return;
        }
        setUser(data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
  

  useEffect(() => {
    checkAuth();
  }, []);
*/

  return (
    <AuthContext.Provider value={{ login, logout, user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
