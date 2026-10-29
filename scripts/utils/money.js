export function formatCurrency(priceCents) { // Cent in Dollar-Text
  return (Math.round(priceCents) / 100).toFixed(2); // Runden, teilen, 2 Nachkommastellen
}

export default formatCurrency; // Auch als Standard-Export
