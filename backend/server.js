const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ============================================
// FUNÇÕES DE CÁLCULO FIBONACCI
// ============================================

function calculateFibonacciLevels(highPrice, lowPrice) {
  const difference = highPrice - lowPrice;
  
  return {
    high: highPrice,
    low: lowPrice,
    level_0: highPrice,
    level_236: highPrice - (difference * 0.236),
    level_382: highPrice - (difference * 0.382),
    level_500: highPrice - (difference * 0.500),
    level_618: highPrice - (difference * 0.618),
    level_786: highPrice - (difference * 0.786),
    level_100: lowPrice
  };
}

function findSwingHighLow(candles, lookback = 20) {
  const recentCandles = candles.slice(-lookback);
  
  let highPrice = 0;
  let lowPrice = Infinity;
  let highIndex = 0;
  let lowIndex = 0;
  
  recentCandles.forEach((candle, index) => {
    const high = parseFloat(candle[2]);
    const low = parseFloat(candle[3]);
    
    if (high > highPrice) {
      highPrice = high;
      highIndex = candles.length - lookback + index;
    }
    if (low < lowPrice) {
      lowPrice = low;
      lowIndex = candles.length - lookback + index;
    }
  });
  
  return { highPrice, lowPrice, highIndex, lowIndex };
}

function generateSignal(candles, fibLevels) {
  const lastCandle = candles[candles.length - 1];
  const currentPrice = parseFloat(lastCandle[4]);
  const prevPrice = parseFloat(candles[candles.length - 2][4]);
  
  const tolerance = 0.005;
  
  let signal = {
    type: 'HOLD',
    strength: 'neutral',
    level: null,
    reason: 'Preço não próximo de nível Fibonacci significativo'
  };
  
  const checkLevel = (price, levelValue) => {
    const diff = Math.abs(price - levelValue) / levelValue;
    return { triggered: diff < tolerance, distance: diff };
  };
  
  const near618 = checkLevel(currentPrice, fibLevels.level_618);
  const near786 = checkLevel(currentPrice, fibLevels.level_786);
  const near236 = checkLevel(currentPrice, fibLevels.level_236);
  const near382 = checkLevel(currentPrice, fibLevels.level_382);
  
  if (near786.triggered && currentPrice > prevPrice) {
    signal = {
      type: 'BUY',
      strength: 'strong',
      level: 'Nível 0.786',
      reason: 'Rejeição de suporte em 78.6% - Sinal de compra FORTE',
      price: currentPrice,
      target: fibLevels.level_618,
      stopLoss: fibLevels.level_100 * 0.98
    };
  } else if (near618.triggered && currentPrice > prevPrice) {
    signal = {
      type: 'BUY',
      strength: 'medium',
      level: 'Nível 0.618',
      reason: 'Rejeição de suporte em 61.8% - Sinal de compra MÉDIO',
      price: currentPrice,
      target: fibLevels.level_382,
      stopLoss: fibLevels.level_100 * 0.98
    };
  }
  
  if (near236.triggered && currentPrice < prevPrice) {
    signal = {
      type: 'SELL',
      strength: 'strong',
      level: 'Nível 0.236',
      reason: 'Rejeição de resistência em 23.6% - Sinal de venda FORTE',
      price: currentPrice,
      target: fibLevels.level_618,
      stopLoss: fibLevels.level_0 * 1.02
    };
  } else if (near382.triggered && currentPrice < prevPrice) {
    signal = {
      type: 'SELL',
      strength: 'medium',
      level: 'Nível 0.382',
      reason: 'Rejeição de resistência em 38.2% - Sinal de venda MÉDIO',
      price: currentPrice,
      target: fibLevels.level_618,
      stopLoss: fibLevels.level_0 * 1.02
    };
  }
  
  return signal;
}

// ============================================
// ROTAS API
// ============================================

app.get('/api/analysis', async (req, res) => {
  try {
    const response = await axios.get('https://api.binance.com/api/v3/klines', {
      params: {
        symbol: 'BTCUSDT',
        interval: '4h',
        limit: 100
      }
    });
    
    const candles = response.data;
    const { highPrice, lowPrice, highIndex, lowIndex } = findSwingHighLow(candles);
    const fibLevels = calculateFibonacciLevels(highPrice, lowPrice);
    const signal = generateSignal(candles, fibLevels);
    
    const lastCandle = candles[candles.length - 1];
    const currentPrice = parseFloat(lastCandle[4]);
    
    const priceHistory = candles.map(candle => ({
      time: new Date(parseInt(candle[0])).toLocaleString('pt-BR'),
      timestamp: parseInt(candle[0]),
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
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
  console.log(`📊 Teste em http://localhost:${PORT}/api/analysis`);
});
