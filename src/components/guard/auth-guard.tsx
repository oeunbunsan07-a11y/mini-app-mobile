import { authService } from '@/apis/services/auth-service';
import { tokenStorage } from '@/storages';
import { router } from 'expo-router';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from 'react';

type JwtPayload = {
  exp?: number;
};

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await tokenStorage.getToken();

        if (!token) {
          setAuthState('unauthenticated');
          return;
        }

        const decoded = jwtDecode<JwtPayload>(token);
        const currentTime = Date.now() / 1000;
        const isExpired = decoded.exp ? decoded.exp < currentTime : true;

        if (isExpired) {
          await authService.refreshToken();
          router.replace("/(tabs)")
          return;
        }

        setAuthState('authenticated');
      } catch (error) {
        console.error('Invalid token:', error);
        await tokenStorage.clear()
        setAuthState('unauthenticated');
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (authState === 'unauthenticated') {
      router.replace('/(auth)/log-in');
    }
  }, [authState]);

  if (authState === 'loading') return null; // or a spinner

  return <>{children}</>;
}
