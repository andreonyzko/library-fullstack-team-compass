import axios, { type AxiosRequestHeaders, type InternalAxiosRequestConfig } from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  // Usa a URL da API vinda do Vite; se não existir, cai pro localhost
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
});

// Interceptor: anexa o Bearer token em todas as requisições (menos login)
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = Cookies.get("token");

  if (token && config.url !== "/api/auth/login") {
    if (!config.headers) config.headers = {} as AxiosRequestHeaders;
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
