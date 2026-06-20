const TICKER_STREAM_URL = 'wss://stream.binance.com:9443/ws/btcusdt@ticker';
const RECONNECT_DELAY_MS = 3000;

/**
 * Abre uma conexão com o stream de ticker da Binance (preço em tempo real)
 * e reconecta automaticamente caso a conexão caia.
 *
 * @param {Object} callbacks
 * @param {(price: number) => void} callbacks.onPrice - chamado a cada novo preço recebido.
 * @param {(connected: boolean) => void} [callbacks.onConnectionChange] - chamado quando a conexão abre/cai.
 * @returns {() => void} função para fechar a conexão e cancelar reconexões.
 */
export const createTickerStream = ({ onPrice, onConnectionChange }) => {
  let ws;
  let reconnectTimeout;
  let closedByCaller = false;

  const connect = () => {
    ws = new WebSocket(TICKER_STREAM_URL);

    ws.onopen = () => onConnectionChange?.(true);

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        const price = parseFloat(msg.c); // 'c' = último preço negociado
        onPrice(price);
      } catch (e) {
        console.error('Erro ao processar preço em tempo real:', e);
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
