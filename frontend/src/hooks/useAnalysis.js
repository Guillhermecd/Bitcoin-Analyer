import { useCallback, useEffect, useState } from 'react';
import { fetchAnalysis } from '../services/analysisApi';

const POLL_INTERVAL_MS = 5 * 60 * 1000; // 5 minutos

/**
 * Busca a análise Fibonacci/sinal/swing do backend e a recalcula periodicamente.
 * O preço em si é mantido em tempo real separadamente (ver useLivePrice).
 *
 * @returns {{ data: object|null, loading: boolean, error: string|null, lastUpdate: string|null, refetch: () => void }}
 */
export const useAnalysis = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const refetch = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchAnalysis();
      setData(result);
      setLastUpdate(new Date().toLocaleTimeString('pt-BR'));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Erro ao buscar análise:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
    const interval = setInterval(refetch, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [refetch]);

  return { data, loading, error, lastUpdate, refetch };
};
