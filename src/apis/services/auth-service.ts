import { tokenStorage } from "@/storages";
import { apiInstance } from "../core";

class AuthService {
  private apiInstance: any;

  constructor(apiInstance: any) {
    this.apiInstance = apiInstance;
  };

  register = async (payload: any) => {
    const res = await this.apiInstance.post("/auth/register", payload);
    return res.data;
  };

  login = async (payload: any) => {
    const res = await this.apiInstance.post("/auth/login", payload);

    const { accessToken, refreshToken } = res.data;

    await tokenStorage.setToken(accessToken)
    await tokenStorage.setRefreshToken(refreshToken);

    return res.data;
  };

  getProfile = async () => {
    const res = await this.apiInstance.get("/auth/profile");
    return res.data;
  };

  refreshToken = async () => {
    const refreshToken = await tokenStorage.getRefreshToken();
    const res = await this.apiInstance.post("/auth/refresh", {
        refreshToken
    });

    const { accessToken } = res.data;

    await tokenStorage.setToken(accessToken);

    return res.data;
  }
};

export const authService = new AuthService(apiInstance);
