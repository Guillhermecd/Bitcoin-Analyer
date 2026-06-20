/**
 * Classifica o risco de uma operação recomendada.
 * Risco "alto" se a operação representa >=30% do portfólio,
 * ou se o sinal é forte e a distância até o stop/entrada é >=5%.
 */
export const classifyRisk = ({ tradePctOfPortfolio, strength, currentPrice, stopLoss, entryPrice }) => {
  const factorA_high = tradePctOfPortfolio >= 30; // operação >=30% do portfólio
  const referencePrice = stopLoss || entryPrice || currentPrice;
  const stopDistancePct = referencePrice
    ? (Math.abs(currentPrice - referencePrice) / currentPrice) * 100
    : 0;
  const factorB_high = strength === 'strong' && stopDistancePct >= 5;
  return factorA_high || factorB_high ? 'alto' : 'médio';
};

/**
 * Calcula a recomendação de posição (comprar/vender, quanto e com qual risco)
 * a partir dos dados da análise e da posição informada pelo usuário.
 *
 * Função pura: não lê estado de componente, recebe tudo via parâmetros.
 */
export const calculatePositionRecommendation = ({ data, btcHolding, usdAvailable }) => {
  const btcQty = parseFloat(btcHolding);
  const usdCash = parseFloat(usdAvailable);
  const validBtcQty = !isNaN(btcQty) && btcQty > 0 ? btcQty : 0;
  const validUsdCash = !isNaN(usdCash) && usdCash > 0 ? usdCash : 0;

  const totalPortfolioUSD = validBtcQty * data.currentPrice + validUsdCash;
  if (totalPortfolioUSD <= 0) return { status: 'EMPTY' };

  const { type, strength, stopLoss, price } = data.signal;
  if (type === 'HOLD' || !type) return { status: 'WAIT' };

  const isBuy = type === 'BUY';
  if (isBuy && validUsdCash <= 0) {
    return { status: 'NO_FUNDS', message: 'Sem saldo USD disponível para comprar.' };
  }
  if (!isBuy && validBtcQty <= 0) {
    return { status: 'NO_FUNDS', message: 'Sem BTC em posse para vender.' };
  }

  const allocationPct = strength === 'strong' ? 0.5 : 0.25; // 50% forte, 25% médio
  const recommendedUSD = isBuy
    ? validUsdCash * allocationPct
    : validBtcQty * allocationPct * data.currentPrice;
  const recommendedBTC = recommendedUSD / data.currentPrice;
  const tradePctOfPortfolio = (recommendedUSD / totalPortfolioUSD) * 100;

  const risk = classifyRisk({
    tradePctOfPortfolio,
    strength,
    currentPrice: data.currentPrice,
    stopLoss,
    entryPrice: price
  });

  return { status: 'RECOMMEND', action: type, recommendedUSD, recommendedBTC, tradePctOfPortfolio, risk };
};
