import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../lib/axios';

interface User {
  id: string;
  email?: string;
  phone?: string;
  role: 'worker' | 'employer' | 'admin';
  languagePreference: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuthData: (user: User, token: string) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const setAuthData = (userData: User, token: string) => {
    setUser(userData);
    setAccessToken(token);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      setUser(null);
      setAccessToken(null);
    }
  };

  // Setup Axios interceptors
  useEffect(() => {
    const requestIntercept = api.interceptors.request.use(
      (config) => {
        if (accessToken) {
          config.headers['Authorization'] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseIntercept = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config;
        if (error?.response?.status === 401 && !prevRequest?.sent) {
          prevRequest.sent = true;
          try {
            const { data } = await api.post('/auth/refresh-token');
            const newAccessToken = data.data.accessToken;
            setAccessToken(newAccessToken);
            prevRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
            return api(prevRequest);
          } catch (refreshError) {
            setUser(null);
            setAccessToken(null);
            return Promise.reject(refreshError);
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.request.eject(requestIntercept);
      api.interceptors.response.eject(responseIntercept);
    };
  }, [accessToken]);

  // Attempt silent refresh on initial load
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data } = await api.post('/auth/refresh-token');
        if (data?.data?.accessToken) {
          // Note: In a real app we might also return user data from refresh endpoint.
          // For now, if we get an access token, we assume logged in.
          // In the actual backend, we should ideally fetch /me to get user details.
          setAccessToken(data.data.accessToken);
          // Assuming the backend has a /auth/me route to fetch profile, which we should add later.
        }
      } catch (error) {
        // No valid refresh token
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  const value = {
    user,
    accessToken,
    isAuthenticated: !!accessToken,
    isLoading,
    setAuthData,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
