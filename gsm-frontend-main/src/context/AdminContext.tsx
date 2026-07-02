import React, { createContext, useState, useEffect, useCallback } from 'react';
import * as jwt from 'jsonwebtoken';
import { useQueryClient } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { adminService } from '@/services/admin.service';
import { IAdmin } from '@/types/admin.interface';
import { useQuery } from '@tanstack/react-query';
import { useAccount } from 'wagmi';
import { HttpService } from '@/services/base.service';

interface AuthContextProps {
  token: string | null;
  isAuthenticated: boolean;
  clearAuthData: () => void;
  isAdmin: boolean;
}

const AdminContext = createContext<AuthContextProps | undefined>(undefined);

const AdminProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { address } = useAccount();

  const { data } = useQuery<IAdmin>({
    queryKey: ['admin', address],
    queryFn: adminService.getAdmin,
    enabled: !!isAuthenticated,
  });

  const isAdmin = Boolean(data?.data?.data?.address);

  // Clear authentication data
  const clearAuthData = useCallback(() => {
    localStorage.removeItem('dynamic_authentication_token');
    Cookies.remove('dynamic_authentication_token');
    queryClient.removeQueries({ queryKey: ['auth-user'] });
    setToken(null);
    setIsAuthenticated(false);
  }, [queryClient]);

  // Validate the token
  const isValidToken = (token: string): boolean => {
    try {
      const decoded: any = jwt.decode(token);
      return decoded && decoded.exp * 1000 > Date.now(); // Check expiration
    } catch (error) {
      console.error('Invalid coin', error);
      return false;
    }
  };

  useEffect(() => {
    const dynamic_authentication_token = localStorage.getItem(
      'dynamic_authentication_token',
    );
    const token = dynamic_authentication_token?.replace(/^"|"$/g, ''); // Adjusted regex
    // if (token) {
    //     config.headers['Authorization'] = `Bearer ${token}`;
    // }

    if (token && isValidToken(token)) {
      const decodedUser = jwt.decode(token);

      queryClient.setQueryData(['auth-user'], decodedUser);
      setToken(token);
      HttpService.setToken(token);
      setIsAuthenticated(true);
    } else {
      // clearAuthData();
    }
  }, [clearAuthData, queryClient, address]);

  return (
    <AdminContext.Provider
      value={{ token, isAuthenticated, clearAuthData, isAdmin }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export { AdminProvider, AdminContext };
