import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

export type UserType = 'adm' | 'motoboy';

export interface User {
  id: string;
  phone: string;
  name: string;
  type: UserType;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isSignedIn: boolean;
  login: (phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  selectUserType: (type: UserType) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore token on app launch
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const savedToken = await SecureStore.getItemAsync('auth_token');
        const savedUser = await SecureStore.getItemAsync('auth_user');
        
        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
      } catch (e) {
        console.error('Failed to restore token:', e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const login = async (phone: string, password: string) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      // For now, mock authentication
      const mockToken = 'mock_token_' + Date.now();
      const mockUser: User = {
        id: 'user_' + Date.now(),
        phone,
        name: 'User ' + phone,
        type: 'motoboy', // Will be changed by selectUserType
      };

      await SecureStore.setItemAsync('auth_token', mockToken);
      await SecureStore.setItemAsync('auth_user', JSON.stringify(mockUser));

      setToken(mockToken);
      setUser(mockUser);
    } catch (e) {
      console.error('Login failed:', e);
      throw e;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await SecureStore.deleteItemAsync('auth_token');
      await SecureStore.deleteItemAsync('auth_user');
      setToken(null);
      setUser(null);
    } catch (e) {
      console.error('Logout failed:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const selectUserType = (type: UserType) => {
    if (user) {
      const updatedUser = { ...user, type };
      setUser(updatedUser);
      SecureStore.setItemAsync('auth_user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isSignedIn: !!token,
    login,
    logout,
    selectUserType,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
