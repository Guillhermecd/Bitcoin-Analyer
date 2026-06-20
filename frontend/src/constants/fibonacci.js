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

/** Opções do seletor de período do gráfico (em nº de candles de 4h). */
export const CHART_RANGE_OPTIONS = [
  { label: '24', value: 24 },
  { label: '50', value: 50 },
  { label: '100', value: 100 }
];
