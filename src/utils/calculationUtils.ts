
/**
 * Business calculation utilities - Main export file
 * This file re-exports all calculation functions from their respective modules
 */

// Export types
export type { 
  BusinessParams, 
  FunnelDistribution,
  FunnelBudget,
  CalculationResults 
} from './types/business';

// Export core calculations
export { 
  calculateBusinessMetrics,
  calculateFunnelBudget
} from './calculations/core';

// Export chart data generators
export { 
  generateBreakEvenChartData, 
  generateCostBreakdownData,
  generateMarketingCostData 
} from './charts/chartDataGenerators';

// Export sensitivity analysis
export { generateSensitivityScenarios } from './analysis/sensitivityAnalysis';

// Export formatters
export { formatCurrency, formatPercent } from './formatting/formatters';

// Alias for backward compatibility if needed
import { CalculationResults } from './types/business';
export type BusinessMetricsResults = CalculationResults;
