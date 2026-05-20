import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = "auth_token";

export const tokenStorage = {
  setToken: async (token: string) => {
    try {
      await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (e) {
      console.error("Error saving token:", e);
    }
  },

  getToken: async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (e) {
      console.error("Error getting token:", e);
      return null;
    }
  },

  removeToken: async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (e) {
      console.error("Error removing token:", e);
    }
  },
};
