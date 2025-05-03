
/**
 * Business calculation types
 */

// Main business parameters
export interface BusinessParams {
  monthlyUnits: number;
  unitDirectCost: number;
  monthlyFixedCost: number;
  profitMargin: number;
  variableCostMargin: number;
  marketingCosts: MarketingCosts;
  targetProfit?: number; // إضافة حقل الربح المستهدف (اختياري)
  funnelDistribution: FunnelDistribution; // توزيع القمع التسويقي
}

// Marketing costs parameters
export interface MarketingCosts {
  advertisingCostPercentage: number; // New field for percentage of sales
  advertisingTaxRate: number;
  contentProductionCost: number;
  influencerCost: number;
  marketingTeamCost: number;
}

// Marketing funnel distribution
export interface FunnelDistribution {
  tofu: number; // نسبة ميزانية الوعي (أعلى القمع)
  mofu: number; // نسبة ميزانية الاهتمام (وسط القمع)
  bofu: number; // نسبة ميزانية التحويل (أسفل القمع)
}

// Results of calculations
export interface CalculationResults {
  unitCostWithVariableMargin: number;
  sellingPrice: number;
  monthlyVariableCost: number;
  totalMonthlySales: number;
  totalMonthlyCost: number;
  monthlyProfit: number;
  breakEvenUnits: number;
  breakEvenRevenue: number;
  totalMarketingCost: number;
  advertisingTaxAmount: number;
  totalAdvertisingCost: number;
  roi: number; // Return on Investment
  paybackPeriodMonths: number; // Payback period in months
  targetProfitUnits?: number; // وحدات الربح المستهدف
  targetProfitRevenue?: number; // إيرادات الربح المستهدف
  marginOfSafety?: number; // هامش الأمان بالوحدات
  marginOfSafetyPercentage?: number; // هامش الأمان كنسبة مئوية
  marginOfSafetyRevenue?: number; // هامش الأمان بالإيرادات
  funnelBudget?: FunnelBudget; // ميزانيات القمع التسويقي
}

// Marketing funnel budget distribution
export interface FunnelBudget {
  tofu: number; // ميزانية الوعي (أعلى القمع)
  mofu: number; // ميزانية الاهتمام (وسط القمع)
  bofu: number; // ميزانية التحويل (أسفل القمع)
}
