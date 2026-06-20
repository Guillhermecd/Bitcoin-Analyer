/**
 * Formata um valor numérico como preço em dólar, no padrão pt-BR
 * (separador de milhar "." e decimal ",").
 */
export const formatPrice = (price) => {
  return `$${parseFloat(price).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};
