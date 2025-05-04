
/**
 * Business calculation types
 */

// Main business parameters - used for calculations only, not storage
export interface BusinessParams {
  // الحقول الأساسية - Basic fields
  monthlyUnits: number;                // عدد الوحدات الشهرية
  unitDirectCost: number;              // تكلفة الوحدة المباشرة
  monthlyFixedCost: number;            // التكاليف الثابتة الشهرية
  profitMarginPercent: number;         // هامش الربح المستهدف (0-100)
  variableCostPercent: number;         // نسبة التكاليف المتغيرة (0-100)
  initialInvestment: number;           // الاستثمار الأولي
  targetProfit?: number;               // الربح المستهدف (اختياري)
  
  // تكاليف التسويق - Marketing costs
  marketingCosts: {
    marketingBudget: number;           // ميزانية التسويق الشهرية
    advertisingCostPercent: number;    // نسبة تكلفة الإعلان (0-100)
    advertisingTaxRate: number;        // معدل الضريبة على الإعلانات (0-1)
    contentProductionCost: number;     // تكلفة إنتاج المحتوى
    influencerCost: number;            // تكلفة التسويق بالمؤثرين
    marketingTeamCost: number;         // تكلفة فريق التسويق
  };
  
  // توزيع ميزانية التسويق - Marketing funnel distribution
  funnelDistribution: FunnelDistribution;
}

// Marketing funnel distribution
export interface FunnelDistribution {
  tofu: number;   // نسبة ميزانية الوعي - أعلى القمع (0-100)
  mofu: number;   // نسبة ميزانية الاهتمام - وسط القمع (0-100)
  bofu: number;   // نسبة ميزانية التحويل - أسفل القمع (0-100)
}

// Results of calculations
export interface CalculationResults {
  // الأسعار والتكاليف للوحدة - Unit prices and costs
  unitCostWithVariable: number;       // تكلفة الوحدة مع التكاليف المتغيرة
  sellingPrice: number;               // سعر البيع
  contributionMargin: number;         // هامش المساهمة للوحدة
  
  // المبيعات والتكاليف الشهرية - Monthly sales and costs
  monthlyVariableCost: number;        // التكاليف المتغيرة الشهرية
  totalMonthlySales: number;          // إجمالي المبيعات الشهرية
  totalMonthlyCost: number;           // إجمالي التكاليف الشهرية
  monthlyProfit: number;              // الربح الشهري
  
  // نقطة التعادل - Break even
  breakEvenUnits: number;             // نقطة التعادل بالوحدات
  breakEvenRevenue: number;           // نقطة التعادل بالإيرادات
  breakEvenMonths: number;            // نقطة التعادل بالأشهر
  
  // تكاليف التسويق - Marketing costs
  totalMarketingCost: number;         // إجمالي تكاليف التسويق
  fixedMarketingCost: number;         // تكاليف التسويق الثابتة
  variableMarketingCost: number;      // تكاليف التسويق المتغيرة
  advertisingTaxAmount: number;       // مبلغ الضريبة على الإعلانات
  
  // مؤشرات الاستثمار - Investment indicators
  roi: number;                        // العائد على الاستثمار (نسبة مئوية)
  paybackPeriodMonths: number;        // فترة استرداد الاستثمار بالأشهر
  
  // الأهداف المالية - Financial targets (optional)
  targetProfitUnits?: number;         // وحدات الربح المستهدف
  targetProfitRevenue?: number;       // إيرادات الربح المستهدف
  
  // هامش الأمان - Safety margin
  marginOfSafety?: number;            // هامش الأمان بالوحدات
  marginOfSafetyPercent?: number;     // هامش الأمان كنسبة مئوية
  marginOfSafetyRevenue?: number;     // هامش الأمان بالإيرادات
  
  // توزيع ميزانية التسويق - Marketing funnel budget
  funnelBudget?: FunnelBudget;
}

// Marketing funnel budget distribution
export interface FunnelBudget {
  tofu: number;  // ميزانية الوعي - أعلى القمع
  mofu: number;  // ميزانية الاهتمام - وسط القمع
  bofu: number;  // ميزانية التحويل - أسفل القمع
}
