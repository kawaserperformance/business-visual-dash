
/**
 * Format currency values consistently
 */
export function formatCurrency(value: number | null | undefined, options?: { compact?: boolean } | string): string {
  // Handle null/undefined values
  if (value === null || value === undefined) {
    value = 0;
  }
  
  // Ensure value is a number
  const numValue = typeof value === 'number' ? value : Number(value) || 0;
  
  // Handle the case where the second parameter might be a string (name) for chart compatibility
  const compact = typeof options === 'object' ? options?.compact || false : false;
  
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    notation: compact ? 'compact' : 'standard'
  }).format(numValue);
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
