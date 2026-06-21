import apiClient from './apiClient';

/** Busca o resumo de mercado do BTC (preço atual, variação e últimas velas) para a /home. */
export const getSummary = async () => {
  const response = await apiClient.get('/api/market/summary');
  return response.data;
};
