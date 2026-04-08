import React, { createContext, useState, ReactNode, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;
  authenticate: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  isAuthenticated: false,
  authenticate: (token: string) => {},
  logout: () => {},
});

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [authToken, setAuthToken] = useState<string | null>(null);

  async function authenticate(token: string) {
    setAuthToken(token);
    try {
      await AsyncStorage.setItem("token", token);
    } catch (error) {
      console.error("Failed to save token to storage:", error);
    }
  }

  async function logout() {
    setAuthToken(null);
    try {
      await AsyncStorage.removeItem("token");
    } catch (error) {
      console.error("Failed to remove token from storage:", error);
    }
  }

  const value = {
    token: authToken,
    isAuthenticated: !!authToken,
    authenticate: authenticate,
    logout: logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
