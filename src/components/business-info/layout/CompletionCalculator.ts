
import { BusinessInformation } from "@/types/business-info";

/**
 * حساب نسبة الاكتمال لقسم معين بناءً على الحقول المطلوبة
 * @param data البيانات المراد فحصها
 * @param fields الحقول المطلوبة
 * @returns نسبة الاكتمال بالأرقام
 */
export const calculateSectionCompletion = (data: any, fields: string[]): number => {
  if (!data) return 0;
  
  let filledFields = 0;
  
  for (const field of fields) {
    const nestedFields = field.split('.');
    
    if (nestedFields.length > 1) {
      // التعامل مع الحقول المتداخلة
      let nested = data;
      let isValid = true;
      
      for (const nestedField of nestedFields) {
        if (!nested || nested[nestedField] === undefined) {
          isValid = false;
          break;
        }
        nested = nested[nestedField];
      }
      
      if (isValid && nested !== undefined && 
          (
            (typeof nested === 'string' && nested.trim() !== '') || 
            (Array.isArray(nested) && nested.length > 0) || 
            (typeof nested === 'number' && nested > 0) ||
            (typeof nested === 'boolean')
          )
        ) {
        filledFields++;
      }
    } else {
      // التعامل مع الحقول البسيطة
      if (data[field] !== undefined && 
          (
            (typeof data[field] === 'string' && data[field].trim() !== '') || 
            (Array.isArray(data[field]) && data[field].length > 0) || 
            (typeof data[field] === 'number' && data[field] > 0) ||
            (typeof data[field] === 'boolean')
          )
        ) {
        filledFields++;
      }
    }
  }
  
  return Math.round((filledFields / fields.length) * 100);
};

/**
 * حساب نسب الاكتمال لجميع أقسام البيانات
 * @param businessInfo بيانات النشاط التجاري
 * @returns كائن يحتوي على النسبة الإجمالية ونسب الأقسام
 */
export const getCompletionData = (businessInfo: BusinessInformation | null) => {
  if (!businessInfo) return {
    totalPercentage: 0,
    sections: {}
  };
  
  const sections = {
    "basic-info": calculateSectionCompletion(businessInfo.basicInfo, [
      "businessName", "industry", "description", "foundedDate", 
      "employeesCount", "location", "contactInfo.email"
    ]),
    "products-services": calculateSectionCompletion(businessInfo.productsServices, [
      "items", "averageUnitCost", "averageSellingPrice", "averageProfitMargin"
    ]),
    "market-info": calculateSectionCompletion(businessInfo.marketInfo, [
      "targetMarket", "marketSize", "competitors", "marketShare", "marketGrowthRate", "targetAudience"
    ]),
    "financial-plan": calculateSectionCompletion(businessInfo.financialPlan, [
      "monthlyFixedCost", "monthlyVariableCostMargin", "expectedMonthlyUnits",
      "expectedRevenueGrowth", "initialInvestment", "breakEvenTimeframe"
    ]),
    "marketing-strategy": calculateSectionCompletion(businessInfo.marketingStrategy, [
      "channels", "marketingBudget", "advertisingCostPercentage", 
      "contentProductionCost", "influencerMarketingCost", "marketingTeamCost"
    ])
  };
  
  // حساب النسبة الإجمالية
  const totalValues = Object.values(sections) as number[];
  const totalPercentage = totalValues.length > 0 ? 
    Math.round(totalValues.reduce((sum, value) => sum + value, 0) / totalValues.length) : 0;
  
  return {
    totalPercentage,
    sections
  };
};
