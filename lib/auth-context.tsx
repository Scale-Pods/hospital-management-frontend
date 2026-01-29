"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type UserRole = "patient" | "doctor" | "pharmacist" | "admin" | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  ecardNumber?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User & { password: string }> = {
  "patient@demo.com": {
    id: "P001",
    name: "Rajesh Kumar",
    email: "patient@demo.com",
    role: "patient",
    ecardNumber: "ECARD-2024-001234",
    password: "demo123",
  },
  "doctor@demo.com": {
    id: "D001",
    name: "Dr. Priya Sharma",
    email: "doctor@demo.com",
    role: "doctor",
    department: "General Medicine",
    password: "demo123",
  },
  "pharmacist@demo.com": {
    id: "PH001",
    name: "Amit Patel",
    email: "pharmacist@demo.com",
    role: "pharmacist",
    password: "demo123",
  },
  "admin@demo.com": {
    id: "A001",
    name: "Administrator",
    email: "admin@demo.com",
    role: "admin",
    password: "demo123",
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (
    email: string,
    password: string,
    role: UserRole
  ): Promise<boolean> => {
    // Mock authentication
    const mockUser = mockUsers[email];
    if (mockUser && mockUser.password === password && mockUser.role === role) {
      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
