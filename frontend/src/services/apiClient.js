import axios from 'axios';

export const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const AUTH_ENDPOINTS = ['/api/auth/login', '/api/auth/register'];

/** Instância axios compartilhada: injeta o token de acesso e trata sessão expirada. */
const apiClient = axios.create({ baseURL: API_BASE_URL });

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthEndpoint = AUTH_ENDPOINTS.some((path) => error.config?.url?.includes(path));

    // 401 em rota protegida = sessão expirada/inválida; em login/cadastro é só credencial errada.
    if (error.response?.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
