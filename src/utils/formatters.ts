
/**
 * Utility functions for consistent formatting across the application
 */

/**
 * Format a number as currency (Saudi Riyal)
 * @param value The number to format
 * @param options Formatting options
 * @returns Formatted currency string
 */
export function formatCurrency(
  value: number,
  options: {
    locale?: string,
    minimumFractionDigits?: number,
    maximumFractionDigits?: number,
    compact?: boolean
  } = {}
): string {
  const {
    locale = 'ar-SA',
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    compact = false
  } = options;

  // Use appropriate notation based on the compact option
  const notation = compact ? 'compact' : 'standard';
  
  // Format the number as currency
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits,
    maximumFractionDigits,
    notation
  }).format(value);
}

/**
 * Format a number with specified options
 * @param value The number to format
 * @param options Formatting options
 * @returns Formatted number string
 */
export function formatNumber(
  value: number,
  options: {
    locale?: string,
    minimumFractionDigits?: number,
    maximumFractionDigits?: number,
    compact?: boolean,
    signDisplay?: 'auto' | 'never' | 'always' | 'exceptZero'
  } = {}
): string {
  const {
    locale = 'ar-SA',
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    compact = false,
    signDisplay = 'auto'
  } = options;

  // Use appropriate notation based on the compact option
  const notation = compact ? 'compact' : 'standard';
  
  // Format the number
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits,
    maximumFractionDigits,
    notation,
    signDisplay
  }).format(value);
}

/**
 * Format a percentage value
 * @param value The percentage value (0-100)
 * @param options Formatting options
 * @returns Formatted percentage string
 */
export function formatPercentage(
  value: number,
  options: {
    locale?: string,
    minimumFractionDigits?: number,
    maximumFractionDigits?: number,
    includeSymbol?: boolean
  } = {}
): string {
  const {
    locale = 'ar-SA',
    minimumFractionDigits = 0,
    maximumFractionDigits = 1,
    includeSymbol = true
  } = options;
  
  if (includeSymbol) {
    // Format with percentage symbol
    return new Intl.NumberFormat(locale, {
      style: 'percent',
      minimumFractionDigits,
      maximumFractionDigits
    }).format(value / 100);
  } else {
    // Format without percentage symbol
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits,
      maximumFractionDigits
    }).format(value);
  }
}

/**
 * Format a date consistently
 * @param date The date to format
 * @param options Formatting options
 * @returns Formatted date string
 */
export function formatDate(
  date: Date | string | number,
  options: {
    locale?: string,
    format?: 'short' | 'medium' | 'long' | 'full'
  } = {}
): string {
  const {
    locale = 'ar-SA',
    format = 'medium'
  } = options;
  
  const dateObj = date instanceof Date ? date : new Date(date);
  
  // Format the date based on the specified format
  return new Intl.DateTimeFormat(locale, {
    dateStyle: format
  }).format(dateObj);
}

/**
 * Format a relative time (e.g., "2 days ago")
 * @param date The date to format
 * @param options Formatting options
 * @returns Formatted relative time string
 */
export function formatRelativeTime(
  date: Date | string | number,
  options: {
    locale?: string
  } = {}
): string {
  const {
    locale = 'ar-SA'
  } = options;
  
  const dateObj = date instanceof Date ? date : new Date(date);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
  
  // Define time units in seconds
  const minute = 60;
  const hour = minute * 60;
  const day = hour * 24;
  const week = day * 7;
  const month = day * 30;
  const year = day * 365;
  
  // Choose the appropriate unit
  let value, unit;
  
  if (diffInSeconds < minute) {
    value = diffInSeconds;
    unit = 'second';
  } else if (diffInSeconds < hour) {
    value = Math.floor(diffInSeconds / minute);
    unit = 'minute';
  } else if (diffInSeconds < day) {
    value = Math.floor(diffInSeconds / hour);
    unit = 'hour';
  } else if (diffInSeconds < week) {
    value = Math.floor(diffInSeconds / day);
    unit = 'day';
  } else if (diffInSeconds < month) {
    value = Math.floor(diffInSeconds / week);
    unit = 'week';
  } else if (diffInSeconds < year) {
    value = Math.floor(diffInSeconds / month);
    unit = 'month';
  } else {
    value = Math.floor(diffInSeconds / year);
    unit = 'year';
  }
  
  // Format the relative time
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  return rtf.format(-value, unit as Intl.RelativeTimeFormatUnit);
}
