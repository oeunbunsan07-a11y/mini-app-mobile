import { tokenStorage } from '@/storages';
import { router } from 'expo-router';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

type JwtPayload = {
  exp?: number;
};

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await tokenStorage.getToken();

        if (!token) {
          return;
        }

        const decoded = jwtDecode<JwtPayload>(token);

        // exp is in seconds
        const currentTime = Date.now() / 1000;

        const isExpired = decoded.exp
          ? decoded.exp < currentTime
          : true;

        if (isExpired) {
          // You should call refresh token here.
          await tokenStorage.removeToken();
          router.replace('/(auth)/log-in');
          return;
        }

        setIsAuthenticated(true);

      } catch (error) {
        console.error('Invalid token:', error);

        await tokenStorage.removeToken();
        router.replace('/(auth)/log-in');

      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      router.replace('/(auth)/log-in');
    }
  }, [isAuthenticated, loading]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <>{children}</>;
}
