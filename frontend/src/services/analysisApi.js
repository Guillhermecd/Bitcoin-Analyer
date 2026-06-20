import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

/** Busca a análise Fibonacci/sinal/swing/priceHistory mais recente do backend. */
export const fetchAnalysis = async () => {
  const response = await axios.get(`${API_BASE_URL}/api/analysis`);
  return response.data;
};
