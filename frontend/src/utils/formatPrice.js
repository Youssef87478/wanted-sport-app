export const formatPrice = (amount) => {
  const value = Number(amount) || 0;
  return `${Math.round(value).toLocaleString("fr-MA")} DH`;
};
