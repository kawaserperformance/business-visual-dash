
/**
 * Format currency values consistently
 */
export function formatCurrency(value: number, compact: boolean = false): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    notation: compact ? 'compact' : 'standard'
  }).format(value);
}

/**
 * Format percentage values consistently
 */
export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value / 100);
}

/**
 * Formatter function for chart components that need a name parameter
 * This is a wrapper around formatCurrency to match the expected signature
 */
export function chartCurrencyFormatter(value: number, name?: string): string {
  return formatCurrency(value);
}
