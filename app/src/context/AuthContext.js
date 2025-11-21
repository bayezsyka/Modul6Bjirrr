// app/src/context/AuthContext.js
import React, { createContext, useContext, useState } from "react";
import { BACKEND_URL } from "../services/config.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id, email } atau null
  const [token, setToken] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  async function authRequest(path, options = {}) {
    if (!BACKEND_URL) {
      throw new Error("BACKEND_URL is not set in app.json");
    }

    const res = await fetch(`${BACKEND_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });

    const json = await res.json().catch(() => null);

    if (!res.ok) {
      const message = json?.error || `Request failed with status ${res.status}`;
      return { ok: false, error: message };
    }

    return { ok: true, data: json };
  }

  const login = async (email, password) => {
    try {
      setAuthLoading(true);

      const result = await authRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      if (!result.ok) {
        return { ok: false, error: result.error };
      }

      const { token: newToken, user: newUser } = result.data;
      setUser(newUser);
      setToken(newToken);

      return { ok: true, user: newUser, token: newToken };
    } catch (err) {
      console.error("Login error (frontend):", err);
      return { ok: false, error: "Unable to login. Check your connection." };
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (email, password) => {
    try {
      setAuthLoading(true);

      const result = await authRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      if (!result.ok) {
        return { ok: false, error: result.error };
      }

      const { token: newToken, user: newUser } = result.data;
      setUser(newUser);
      setToken(newToken);

      return { ok: true, user: newUser, token: newToken };
    } catch (err) {
      console.error("Register error (frontend):", err);
      return { ok: false, error: "Unable to register. Check your connection." };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const value = {
    user,
    token,
    authLoading,
    login,
    register,
    logout,
    isLoggedIn: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
