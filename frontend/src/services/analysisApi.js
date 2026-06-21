import apiClient from './apiClient';

/** Busca a análise Fibonacci/sinal/swing/priceHistory mais recente do backend. */
export const fetchAnalysis = async () => {
  const response = await apiClient.get('/api/analysis');
  return response.data;
};
