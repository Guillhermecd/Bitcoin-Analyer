import { useEffect, useState } from 'react';
import { fetchKlines, createKlineStream } from '../services/binanceKlines';

/**
 * Busca o histórico de candles da Binance para o timeframe/quantidade selecionados
 * e mantém a vela em formação atualizada em tempo real via WebSocket.
 *
 * @param {string} interval - timeframe Binance (ex.: '1m', '5m', '4h').
 * @param {number} limit - quantidade de velas no histórico inicial.
 * @returns {{ candles: object[], liveCandle: object|null, loading: boolean, error: string|null, connected: boolean }}
 */
export const useLiveCandles = (interval, limit) => {
  const [candles, setCandles] = useState([]);
  const [liveCandle, setLiveCandle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setCandles([]);
    setLiveCandle(null);

    fetchKlines({ interval, limit })
      .then((data) => {
        if (!cancelled) {
          setCandles(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          console.error('Erro ao buscar histórico de candles:', err);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const close = createKlineStream({
      interval,
      onCandle: setLiveCandle,
      onConnectionChange: setConnected
    });

    return () => {
      cancelled = true;
      close();
    };
  }, [interval, limit]);

  return { candles, liveCandle, loading, error, connected };
};
