import asyncHandler from '../utils/asyncHandler.js';
import { getKlines } from '../services/binanceService.js';
import { calculateFibonacciLevels, findSwingHighLow, generateSignal } from '../services/fibonacciService.js';

export const getMarketSummary = asyncHandler(async (req, res) => {
  const candles = await getKlines({ symbol: 'BTCUSDT', interval: '1h', limit: 12 });

  const lastCandle = candles[candles.length - 1];
  const firstCandle = candles[0];
  const currentPrice = parseFloat(lastCandle[4]);
  const openPrice24h = parseFloat(firstCandle[1]);
  const changePercent = ((currentPrice - openPrice24h) / openPrice24h) * 100;

  const recentCandles = candles.map((candle) => {
    const open = parseFloat(candle[1]);
    const close = parseFloat(candle[4]);
    return {
      time: new Date(parseInt(candle[0], 10)).toLocaleString('pt-BR'),
      open,
      close,
      changePercent: ((close - open) / open) * 100
    };
  });

  res.json({
    success: true,
    symbol: 'BTCUSDT',
    currentPrice,
    changePercent,
    timestamp: new Date(lastCandle[0]).toISOString(),
    recentCandles
  });
});

export const getAnalysis = asyncHandler(async (req, res) => {
  const candles = await getKlines({ symbol: 'BTCUSDT', interval: '4h', limit: 100 });

  const { highPrice, lowPrice, highIndex, lowIndex } = findSwingHighLow(candles);
  const fibLevels = calculateFibonacciLevels(highPrice, lowPrice);
  const signal = generateSignal(candles, fibLevels);

  const lastCandle = candles[candles.length - 1];
  const currentPrice = parseFloat(lastCandle[4]);

  const priceHistory = candles.map((candle) => ({
    time: new Date(parseInt(candle[0], 10)).toLocaleString('pt-BR'),
    timestamp: parseInt(candle[0], 10),
    open: parseFloat(candle[1]),
    high: parseFloat(candle[2]),
    low: parseFloat(candle[3]),
    close: parseFloat(candle[4])
  }));

  res.json({
    success: true,
    currentPrice,
    timestamp: new Date(lastCandle[0]).toISOString(),
    fibonacci: fibLevels,
    signal,
    swingAnalysis: {
      highPrice,
      lowPrice,
      range: highPrice - lowPrice,
      highOccurredCandles: candles.length - 1 - highIndex,
      lowOccurredCandles: candles.length - 1 - lowIndex
    },
    priceHistory,
    interval: '4 horas',
    symbol: 'BTCUSDT'
  });
});
