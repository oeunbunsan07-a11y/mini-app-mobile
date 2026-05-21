import { tokenStorage } from '@/storages';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';

// Do not delete it, it is important
export default function Index() {
  useEffect(() => {
    handleRedirect();
  }, []);

  const handleRedirect = async () => {
    const token = await tokenStorage.getToken();

    // Check if token exists and is not expired
    if (token && !isTokenExpired(token)) {
      router.replace('/(tabs)');
    }
  };

  // Example expiration checker
  const isTokenExpired = (token: string) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch (error) {
      return true;
    }
  };

  return (
    <View>
      <Text>Index</Text>
    </View>
  );
}
