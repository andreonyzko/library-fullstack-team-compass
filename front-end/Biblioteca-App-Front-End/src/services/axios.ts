import axios, { type AxiosRequestHeaders, type InternalAxiosRequestConfig } from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

// Interceptor para adicionar o token em todas as requisições
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = Cookies.get("token");

  // não envia token no login
  if (token && config.url !== "/api/auth/login") {
    if (!config.headers) config.headers = {} as AxiosRequestHeaders;
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


export default api;
