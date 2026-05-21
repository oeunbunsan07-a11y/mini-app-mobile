import { tokenStorage } from "@/storages";
import axios from "axios";

export const apiInstance = axios.create({

  baseURL: "http://localhost:8080/api",
  // baseURL: "http://192.168.168.128:8080/api",

  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token dynamically
apiInstance.interceptors.request.use(async (config) => {
  const token = await tokenStorage.getToken();

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let isRefreshing = false;
let failedQueue: any[] = [];

apiInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      return Promise.reject({ message: "No response from server" });
    }

    const { status } = error.response;

    // If not 401 → just reject
    if (status !== 401) {
      return Promise.reject(error.response.data);
    }

    // Prevent infinite loop
    if (originalRequest._retry) {
      await tokenStorage.clear();
      return Promise.reject(error.response.data);
    }

    originalRequest._retry = true;

    try {
      // If already refreshing → queue requests
      if (isRefreshing) {
        return new Promise((resolve) => {
          failedQueue.push((token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(apiInstance(originalRequest));
          });
        });
      }

      isRefreshing = true;

      const refreshToken = await tokenStorage.getRefreshToken();

      const res = await axios.post(
        "http://localhost:8080/api/auth/refresh",
        { refreshToken }
      );

      const newAccessToken = res.data.accessToken;
      const newRefreshToken = res.data.refreshToken;

      await tokenStorage.setToken(newAccessToken);
      await tokenStorage.setRefreshToken(newRefreshToken);

      // retry original request
      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      // process queue
      failedQueue.forEach((cb) => cb(newAccessToken));
      failedQueue = [];

      return apiInstance(originalRequest);
    } catch (err) {
      await tokenStorage.clear();
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
);
