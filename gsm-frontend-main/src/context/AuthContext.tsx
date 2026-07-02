import React, { createContext, useState, useCallback } from 'react';
import { HttpService } from '@/services/base.service';
import { authService } from '@/services/auth.service';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { User } from '@/types/user.interface';
import { useDynamicContext, useIsLoggedIn } from '@dynamic-labs/sdk-react-core';
interface AuthContextProps {
  user: User | null;
  token: string | null;
  logout: () => void;
  login: (token: string) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = useIsLoggedIn();
  const [token, setToken] = useState<string | null>(null);
  const { handleLogOut } = useDynamicContext();

  const queryClient = useQueryClient();
  const router = useRouter();

  const { data } = useQuery({
    queryKey: ['auth-user'],
    queryFn: authService.getUser,
    enabled: isLoggedIn,
  });

  const user = data?.data?.data ?? null;

  const clearAuthData = useCallback(() => {
    localStorage.removeItem('access_token');
    queryClient.removeQueries({ queryKey: ['auth-user'] });
    setToken(null);
  }, [queryClient]);

  const logout = useCallback(() => {
    clearAuthData();
    handleLogOut();
    router.push('/');
  }, [clearAuthData, router]);

  const login = useCallback(
    (token: string) => {
      HttpService.setToken(token);

      // const decodedUser = jwt.decode(token);
      queryClient.refetchQueries({ queryKey: ['auth-user'] });
    },
    [queryClient],
  );

  // const authContextValue = useMemo(() => ({ user, token, isAuthenticated, login, logout }), [user, token, isAuthenticated, login, logout]);

  return (
    <AuthContext.Provider value={{ user, token, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };
