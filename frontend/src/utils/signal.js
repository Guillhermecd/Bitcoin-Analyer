/** Cor associada a cada tipo de sinal (BUY/SELL/HOLD). */
export const getSignalColor = (type) => {
  if (type === 'BUY') return '#10b981';
  if (type === 'SELL') return '#ef4444';
  return '#6b7280';
};

/** Rótulo visual para a força do sinal. */
export const getStrengthLabel = (strength) => {
  if (strength === 'strong') return '🔴 FORTE';
  if (strength === 'medium') return '🟡 MÉDIO';
  return '⚪ NEUTRO';
};
