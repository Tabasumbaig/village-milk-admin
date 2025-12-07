// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // initial load from localStorage
    const stored = localStorage.getItem("milk_admin_user");
    return stored ? JSON.parse(stored) : null;
  });

  const isAuthenticated = !!user;

  // fake login (abhi ke liye)
  const login = async (email, password) => {
    // TODO: yahan baad me backend API call karna:
    // const res = await fetch("/api/admin/login", {...})
    // const data = await res.json();

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    // Demo: koi bhi non-empty email/password accepted
    const fakeUser = {
      email,
      name: "Admin",
      role: "ADMIN",
    };

    setUser(fakeUser);
    localStorage.setItem("milk_admin_user", JSON.stringify(fakeUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("milk_admin_user");
  };

  useEffect(() => {
    // future ke liye: token expiry check yahan ho sakta hai
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
