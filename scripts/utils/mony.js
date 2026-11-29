export function formatCurrency(priceCents) {
  return (math.round(priceCents) / 100).toFixed(2);
};
export default formatCurrency;