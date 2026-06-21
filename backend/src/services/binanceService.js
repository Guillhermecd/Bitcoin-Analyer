import axios from 'axios';

const BINANCE_KLINES_URL = 'https://api.binance.com/api/v3/klines';

/** Busca candles (klines) da Binance para o symbol/interval/limit informados. */
export const getKlines = async ({ symbol, interval, limit }) => {
  const response = await axios.get(BINANCE_KLINES_URL, {
    params: { symbol, interval, limit }
  });

  return response.data;
};
