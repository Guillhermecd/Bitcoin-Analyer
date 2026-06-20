import { useEffect, useRef, useState } from 'react';
import { createTickerStream } from '../services/binanceStream';

/**
 * Mantém o preço do Bitcoin atualizado em tempo real via WebSocket da Binance,
 * com reconexão automática e a direção (alta/baixa) do último movimento.
 *
 * @returns {{ livePrice: number|null, priceDirection: 'up'|'down'|null, wsConnected: boolean }}
 */
export const useLivePrice = () => {
  const [livePrice, setLivePrice] = useState(null);
  const [priceDirection, setPriceDirection] = useState(null);
  const [wsConnected, setWsConnected] = useState(false);
  const prevPriceRef = useRef(null);

  useEffect(() => {
    const close = createTickerStream({
      onPrice: (newPrice) => {
        if (prevPriceRef.current !== null) {
          setPriceDirection(newPrice >= prevPriceRef.current ? 'up' : 'down');
        }
        prevPriceRef.current = newPrice;
        setLivePrice(newPrice);
      },
      onConnectionChange: setWsConnected
    });

    return close;
  }, []);

  return { livePrice, priceDirection, wsConnected };
};
