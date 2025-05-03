
/**
 * Utility functions for consistent data formatting across the application
 */

/**
 * Format a number as currency (SAR)
 * @param value Number to format
 * @param minimumFractionDigits Minimum fraction digits (default: 0)
 * @param maximumFractionDigits Maximum fraction digits (default: 0)
 * @returns Formatted currency string
 */
export const formatCurrency = (
  value: number,
  minimumFractionDigits = 0,
  maximumFractionDigits = 0
): string => {
  if (isNaN(value)) return "—";
  
  return new Intl.NumberFormat("ar-SA", {
    style: "currency",
    currency: "SAR",
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);
};

/**
 * Format a number with thousands separators
 * @param value Number to format
 * @param minimumFractionDigits Minimum fraction digits (default: 0)
 * @param maximumFractionDigits Maximum fraction digits (default: 0)
 * @returns Formatted number string
 */
export const formatNumber = (
  value: number,
  minimumFractionDigits = 0,
  maximumFractionDigits = 2
): string => {
  if (isNaN(value)) return "—";
  
  return new Intl.NumberFormat("ar-SA", {
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);
};

/**
 * Format a percentage
 * @param value Number to format as percentage (0.1 = 10%)
 * @param minimumFractionDigits Minimum fraction digits (default: 0)
 * @param maximumFractionDigits Maximum fraction digits (default: 1)
 * @returns Formatted percentage string
 */
export const formatPercentage = (
  value: number,
  minimumFractionDigits = 0,
  maximumFractionDigits = 1
): string => {
  if (isNaN(value)) return "—";
  
  return new Intl.NumberFormat("ar-SA", {
    style: "percent",
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);
};

/**
 * Format a date
 * @param date Date to format
 * @param options Intl.DateTimeFormatOptions
 * @returns Formatted date string
 */
export const formatDate = (
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = { 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  }
): string => {
  if (!date) return "—";
  
  const dateObj = typeof date === "object" ? date : new Date(date);
  
  if (isNaN(dateObj.getTime())) return "—";
  
  return new Intl.DateTimeFormat("ar-SA", options).format(dateObj);
};

/**
 * Truncate text with ellipsis
 * @param text Text to truncate
 * @param maxLength Maximum length
 * @returns Truncated text
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (!text) return "";
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

/**
 * Format large numbers with K, M, B suffixes
 * @param value Number to format
 * @param decimals Number of decimals to show
 * @returns Formatted number with suffix
 */
export const formatCompactNumber = (value: number, decimals = 1): string => {
  if (isNaN(value)) return "—";
  
  if (value === 0) return "0";
  
  const absValue = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  
  if (absValue < 1000) {
    return sign + absValue.toFixed(0);
  } else if (absValue < 1000000) {
    return sign + (absValue / 1000).toFixed(decimals) + " ألف";
  } else if (absValue < 1000000000) {
    return sign + (absValue / 1000000).toFixed(decimals) + " مليون";
  } else {
    return sign + (absValue / 1000000000).toFixed(decimals) + " مليار";
  }
};
