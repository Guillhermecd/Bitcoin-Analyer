import axios from 'axios';

const KLINES_URL = 'https://api.binance.com/api/v3/klines';
const SYMBOL = 'BTCUSDT';
const RECONNECT_DELAY_MS = 3000;

/** Converte um candle bruto da Binance (REST ou WS) para o formato OHLC da lightweight-charts. */
const toCandle = (openTimeMs, open, high, low, close) => ({
  time: Math.floor(openTimeMs / 1000),
  open: parseFloat(open),
  high: parseFloat(high),
  low: parseFloat(low),
  close: parseFloat(close)
});

/** Busca o histórico de candles (klines) da Binance para semear o gráfico. */
export const fetchKlines = async ({ interval, limit }) => {
  const response = await axios.get(KLINES_URL, {
    params: { symbol: SYMBOL, interval, limit }
  });

  return response.data.map((k) => toCandle(k[0], k[1], k[2], k[3], k[4]));
};

/**
 * Abre o stream de klines da Binance (vela em formação ao vivo) para o timeframe
 * informado, com reconexão automática caso a conexão caia.
 *
 * @param {Object} params
 * @param {string} params.interval - timeframe Binance (ex.: '1m', '5m', '4h').
 * @param {(candle: object) => void} params.onCandle - chamado a cada atualização da vela atual.
 * @param {(connected: boolean) => void} [params.onConnectionChange] - chamado quando a conexão abre/cai.
 * @returns {() => void} função para fechar a conexão e cancelar reconexões.
 */
export const createKlineStream = ({ interval, onCandle, onConnectionChange }) => {
  let ws;
  let reconnectTimeout;
  let closedByCaller = false;

  const connect = () => {
    ws = new WebSocket(`wss://stream.binance.com:9443/ws/${SYMBOL.toLowerCase()}@kline_${interval}`);

    ws.onopen = () => onConnectionChange?.(true);

    ws.onmessage = (event) => {
      try {
        const { k } = JSON.parse(event.data);
        onCandle(toCandle(k.t, k.o, k.h, k.l, k.c));
      } catch (e) {
        console.error('Erro ao processar candle em tempo real:', e);
      }
    };

    ws.onerror = () => {
      ws.close();
    };

    ws.onclose = () => {
      onConnectionChange?.(false);
      if (!closedByCaller) {
        reconnectTimeout = setTimeout(connect, RECONNECT_DELAY_MS);
      }
    };
  };

  connect();

  return () => {
    closedByCaller = true;
    clearTimeout(reconnectTimeout);
    if (ws) {
      ws.onclose = null;
      ws.onerror = null;
      ws.close();
    }
  };
};
