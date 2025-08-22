import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const isLoggedIn = !!token;

  const verifyUser = async () => {
    const URL = "http://127.0.0.1:5000/api/auth/me";
    try {
      const response = await fetch(URL, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data?.user);
      } else {
        console.error("Failed to verify user:", response.statusText);
        logout();
      }
    } catch (error) {
      console.error("Error verifying user:", error);
      logout();
    }
  };

  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    navigate("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    navigate("/");
  };

  useEffect(() => {
    if (token) {
      verifyUser();
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, user, login, logout, setToken, token }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
