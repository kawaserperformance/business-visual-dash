
import { BusinessParams } from '../types/business';
import { calculateBusinessMetrics } from '../calculations/core';

/**
 * Generate sensitivity analysis scenarios
 */
export function generateSensitivityScenarios(params: BusinessParams): any[] {
  const baseResults = calculateBusinessMetrics(params);
  const scenarios = [
    { name: "الحالة الأساسية", unitChange: 0, priceChange: 0, fixedCostChange: 0 },
    { name: "زيادة الإنتاج 20%", unitChange: 20, priceChange: 0, fixedCostChange: 0 },
    { name: "خفض الإنتاج 20%", unitChange: -20, priceChange: 0, fixedCostChange: 0 },
    { name: "زيادة السعر 10%", unitChange: 0, priceChange: 10, fixedCostChange: 0 },
    { name: "خفض السعر 10%", unitChange: 0, priceChange: -10, fixedCostChange: 0 },
    { name: "زيادة التكاليف الثابتة 15%", unitChange: 0, priceChange: 0, fixedCostChange: 15 },
    { name: "خفض التكاليف الثابتة 15%", unitChange: 0, priceChange: 0, fixedCostChange: -15 },
    { name: "سيناريو متفائل", unitChange: 20, priceChange: 10, fixedCostChange: -10 },
    { name: "سيناريو متشائم", unitChange: -15, priceChange: -5, fixedCostChange: 10 }
  ];
  
  return scenarios.map(scenario => {
    // Create modified parameters
    const modifiedParams = { ...params };
    
    // Apply unit change
    modifiedParams.monthlyUnits = params.monthlyUnits * (1 + scenario.unitChange / 100);
    
    // Apply price change (affects profit margin)
    const currentPrice = params.unitDirectCost * (1 + params.profitMargin);
    const newPrice = currentPrice * (1 + scenario.priceChange / 100);
    modifiedParams.profitMargin = (newPrice / params.unitDirectCost) - 1;
    
    // Apply fixed cost change
    modifiedParams.monthlyFixedCost = params.monthlyFixedCost * (1 + scenario.fixedCostChange / 100);
    
    // Calculate results with modified parameters
    const results = calculateBusinessMetrics(modifiedParams);
    
    return {
      ...scenario,
      breakEvenUnits: results.breakEvenUnits,
      profit: results.monthlyProfit,
      roi: results.roi
    };
  });
}
