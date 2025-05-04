
import { formatCurrency as originalFormatCurrency } from "@/utils/formatters";

export const formatCurrency = (value: number | string): string => {
  return originalFormatCurrency(Number(value));
};

export const formatPercent = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

// Alias for formatPercent to maintain backward compatibility with function calls
export const formatPercentage = formatPercent;

export const formatNumber = (value: number, decimals: number = 0): string => {
  return value.toFixed(decimals);
};

// Format large numbers with comma separators
export const formatLargeNumber = (value: number): string => {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Format date to Arabic style
export const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date(date).toLocaleDateString('ar-EG', options);
};

// Export a chartCurrencyFormatter for use in charts
export const chartCurrencyFormatter = (value: number): string => {
  return formatCurrency(value);
};
