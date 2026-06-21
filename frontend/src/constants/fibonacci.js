/** Metadados de exibição para cada nível de retração Fibonacci retornado pelo backend. */
export const FIB_ITEMS = [
  { name: '0%', level: 'level_0', description: 'Máximo (Resistência)' },
  { name: '23.6%', level: 'level_236', description: 'Retração Leve' },
  { name: '38.2%', level: 'level_382', description: 'Retração Média' },
  { name: '50%', level: 'level_500', description: 'Retração Média-Alta' },
  { name: '61.8%', level: 'level_618', description: 'Retração Forte' },
  { name: '78.6%', level: 'level_786', description: 'Retração Muito Forte' },
  { name: '100%', level: 'level_100', description: 'Mínimo (Suporte)' }
];

/** Opções do seletor de quantidade de velas exibidas no gráfico. */
export const CHART_RANGE_OPTIONS = [
  { label: '200', value: 200 },
  { label: '500', value: 500 },
  { label: '1000', value: 1000 }
];

/** Opções do seletor de timeframe (intervalo de cada vela, valores aceitos pela Binance). */
export const TIMEFRAME_OPTIONS = [
  { label: '1m', value: '1m' },
  { label: '5m', value: '5m' },
  { label: '15m', value: '15m' },
  { label: '1h', value: '1h' },
  { label: '4h', value: '4h' }
];
