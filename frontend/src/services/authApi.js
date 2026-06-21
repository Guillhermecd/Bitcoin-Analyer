import apiClient from './apiClient';

/** Cria uma nova conta e retorna { token, user }. */
export const register = async ({ name, email, password }) => {
  const response = await apiClient.post('/api/auth/register', { name, email, password });
  return response.data;
};

/** Autentica com email/senha e retorna { token, user }. */
export const login = async ({ email, password }) => {
  const response = await apiClient.post('/api/auth/login', { email, password });
  return response.data;
};

/** Busca os dados do usuário autenticado. */
export const getMe = async () => {
  const response = await apiClient.get('/api/auth/me');
  return response.data;
};
