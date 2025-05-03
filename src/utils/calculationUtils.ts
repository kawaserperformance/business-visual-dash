
/**
 * Business calculation utilities - Main export file
 * This file re-exports all calculation functions from their respective modules
 */

// Export types
export type { 
  BusinessParams, 
  MarketingCosts,
  FunnelDistribution,
  FunnelBudget,
  CalculationResults 
} from './types/business';

// Export core calculations
export { 
  calculateBusinessMetrics,
  calculateTargetProfitUnits,
  calculateMarginOfSafety,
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
export { formatCurrency, formatPercentage } from './formatting/formatters';

// Alias for backward compatibility if needed
import { CalculationResults } from './types/business';
export type BusinessMetricsResults = CalculationResults;
