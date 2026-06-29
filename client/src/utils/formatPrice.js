export function formatPrice(valueInPaise, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format((Number(valueInPaise) || 0) / 100);
}

export function formatCompactPrice(valueInPaise) {
  const rupees = (Number(valueInPaise) || 0) / 100;
  if (rupees >= 100000) return `INR ${(rupees / 100000).toFixed(1)}L`;
  if (rupees >= 1000) return `INR ${(rupees / 1000).toFixed(1)}K`;
  return `INR ${rupees.toFixed(0)}`;
}
