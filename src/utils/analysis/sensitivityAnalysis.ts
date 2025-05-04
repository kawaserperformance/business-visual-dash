
import { BusinessParams } from "../types/business";
import { calculateBusinessMetrics } from "../calculations/core";

/**
 * Generate sensitivity scenarios for different business parameters
 * @param baseParams Base business parameters
 * @returns Array of sensitivity scenarios
 */
export const generateSensitivityScenarios = (baseParams: BusinessParams) => {
  const scenarios = [];
  
  // Generate price variations (-15% to +15%)
  for (let i = -15; i <= 15; i += 5) {
    if (i === 0) continue; // Skip the baseline scenario
    
    const params = { ...baseParams };
    const profitMarginAdjustment = params.profitMarginPercent * (1 + i / 100);
    
    const variantParams = { 
      ...params,
      profitMarginPercent: profitMarginAdjustment
    };
    
    const results = calculateBusinessMetrics(variantParams);
    
    scenarios.push({
      type: "price",
      variant: `${i > 0 ? "+" : ""}${i}%`,
      results,
      params: variantParams,
      change: i
    });
  }
  
  // Generate volume variations (-30% to +30%)
  for (let i = -30; i <= 30; i += 10) {
    if (i === 0) continue; // Skip the baseline scenario
    
    const params = { ...baseParams };
    params.monthlyUnits = Math.round(params.monthlyUnits * (1 + i / 100));
    
    const results = calculateBusinessMetrics(params);
    
    scenarios.push({
      type: "volume",
      variant: `${i > 0 ? "+" : ""}${i}%`,
      results,
      params,
      change: i
    });
  }
  
  // Generate cost variations (-20% to +20%)
  for (let i = -20; i <= 20; i += 5) {
    if (i === 0) continue; // Skip the baseline scenario
    
    const params = { ...baseParams };
    params.unitDirectCost = params.unitDirectCost * (1 + i / 100);
    
    const results = calculateBusinessMetrics(params);
    
    scenarios.push({
      type: "cost",
      variant: `${i > 0 ? "+" : ""}${i}%`,
      results,
      params,
      change: i
    });
  }
  
  return scenarios;
};
