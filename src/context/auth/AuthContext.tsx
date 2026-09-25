"use client";
import { removeCookieToken } from "@/services/cookieStorageService";
import { getLsUser, localStorageKeys } from "@/services/localStorageService";
import { redirect } from "next/navigation";
// AuthContext.tsx
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

// Define types
interface User {
  name: string;
  // Add other user properties as needed
}

interface AuthContextProps {
  user: User | null;
  LOGIN: (userData: User, authToken: string) => void;
  logout: () => void;
}

const AuthContext = createContext({});

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window != undefined) {
      // Check localStorage for existing user and token
      const loggedInUser = getLsUser();
      if (loggedInUser) {
        setUser(loggedInUser);
      }
    }
  }, []);

  const LOGIN = (userData: User, authToken: string) => {
    // Save user and token to localStorage
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem(localStorageKeys.USER_DATA, authToken);

    // Update state
    setUser(userData);
    redirect("/Blogs");
  };

  const logout = () => {
    // Remove user and token from localStorage
    localStorage.removeItem("user");
    localStorage.removeItem(localStorageKeys.USER_DATA);
    localStorage.clear();
    removeCookieToken();
    // Update state
    setUser(null);
    redirect("/login");
  };

  const value: AuthContextProps = {
    user,
    LOGIN,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
export default  AuthContext