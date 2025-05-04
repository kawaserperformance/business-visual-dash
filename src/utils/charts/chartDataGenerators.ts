
import { BusinessParams, CalculationResults } from '../types/business';

/**
 * توليد نقاط البيانات لمخطط نقطة التعادل مع تحسينات في الأداء والمظهر
 */
export function generateBreakEvenChartData(params: BusinessParams, results: CalculationResults) {
  if (!params || !results) {
    console.warn("Missing required parameters for chart generation");
    return [];
  }

  // تحديد الحد الأقصى للوحدات بشكل ديناميكي
  const breakEvenUnitsValue = results.breakEvenUnits || 0;
  const currentUnitsValue = params.monthlyUnits || 0;
  const targetUnitsValue = results.targetProfitUnits || 0;
  
  // حساب أقصى قيمة مع ضمان وجود هامش إضافي مناسب
  let maxUnits = Math.max(
    currentUnitsValue * 1.2, 
    breakEvenUnitsValue * 1.2,
    targetUnitsValue * 1.1
  );
  
  // ضمان وجود قيم متعددة على المحور
  if (maxUnits <= 0) maxUnits = 1000;
  
  // تحسين عدد نقاط البيانات بناءً على عرض الشاشة لتحسين الأداء والوضوح
  const isSmallScreen = window.innerWidth < 768;
  const dataPoints = isSmallScreen ? 8 : 12;
  
  // حساب خطوة الزيادة بين كل نقطة
  const unitStep = maxUnits / dataPoints;
  
  // حساب التكاليف الثابتة (التكاليف الشهرية الثابتة + تكاليف التسويق الثابتة)
  const fixedCosts = params.monthlyFixedCost + (results.fixedMarketingCost || 0);
  
  // إنشاء مصفوفة نقاط البيانات
  return Array.from({ length: dataPoints + 1 }, (_, i) => {
    const units = Math.max(0, i * unitStep);
    
    // حساب الإيرادات بناءً على عدد الوحدات وسعر البيع
    const revenue = units * results.sellingPrice;
    
    // حساب التكاليف المتغيرة والإعلانات
    const variableCost = units * params.unitDirectCost * (1 + params.variableCostMargin);
    const advertisingPercentage = params.marketingCosts?.advertisingCostPercentage || 0;
    const advertisingCost = revenue * (advertisingPercentage / 100);
    
    // حساب إجمالي التكاليف والأرباح
    const totalCost = fixedCosts + variableCost + advertisingCost;
    const profit = revenue - totalCost;
    
    // إضافة علامة خاصة لنقطة التعادل
    const isBreakEvenPoint = units >= breakEvenUnitsValue && 
                            units - unitStep < breakEvenUnitsValue;
    
    return {
      units: Math.round(units),
      revenue: Math.max(0, revenue),
      totalCost: Math.max(0, totalCost),
      fixedCost: fixedCosts,
      profit: profit,
      isBreakEvenPoint: isBreakEvenPoint
    };
  });
}

/**
 * توليد بيانات مخطط توزيع التكاليف مع تحسينات في الألوان والعرض
 */
export function generateCostBreakdownData(params: BusinessParams, results: CalculationResults) {
  if (!params || !results) return [];
  
  const fixedCost = params.monthlyFixedCost || 0;
  const variableCost = results.monthlyVariableCost || 0;
  const marketingCost = results.totalMarketingCost || 0;
  
  // التحقق من وجود قيم سالبة أو صفرية
  const hasNonPositiveValues = fixedCost <= 0 && variableCost <= 0 && marketingCost <= 0;
  if (hasNonPositiveValues) return [];
  
  return [
    { name: "تكاليف ثابتة", value: fixedCost, color: "#2563eb", percentage: 0 },
    { name: "تكاليف متغيرة", value: variableCost, color: "#0d9488", percentage: 0 },
    { name: "تكاليف التسويق", value: marketingCost, color: "#7c3aed", percentage: 0 }
  ].map(item => {
    const totalCost = fixedCost + variableCost + marketingCost;
    const percentage = totalCost > 0 ? (item.value / totalCost) * 100 : 0;
    return {
      ...item,
      percentage: Math.round(percentage * 10) / 10 // تقريب لرقم عشري واحد
    };
  }).filter(item => item.value > 0); // استبعاد العناصر بقيمة صفر
}

/**
 * توليد بيانات توزيع تكاليف التسويق مع تحسينات في الحسابات والعرض
 */
export function generateMarketingCostData(params: BusinessParams, results: CalculationResults) {
  if (!params || !results || !params.marketingCosts) return [];
  
  const { marketingCosts } = params;
  const totalMonthlySales = results.totalMonthlySales || 0;
  
  // حساب تكلفة الإعلانات بشكل صحيح
  const advertisingCost = (marketingCosts.advertisingCostPercentage / 100) * totalMonthlySales;
  const contentCost = marketingCosts.contentProductionCost || 0;
  const influencerCost = marketingCosts.influencerCost || 0;
  const teamCost = marketingCosts.marketingTeamCost || 0;
  
  const totalCost = advertisingCost + contentCost + influencerCost + teamCost;
  
  // التحقق من وجود قيم موجبة
  if (totalCost <= 0) return [];
  
  return [
    { name: "الإعلانات", value: advertisingCost, color: "#2563eb", percentage: 0 },
    { name: "إنتاج المحتوى", value: contentCost, color: "#0d9488", percentage: 0 },
    { name: "المؤثرين", value: influencerCost, color: "#7c3aed", percentage: 0 },
    { name: "فريق التسويق", value: teamCost, color: "#f59e0b", percentage: 0 }
  ].map(item => {
    const percentage = totalCost > 0 ? (item.value / totalCost) * 100 : 0;
    return {
      ...item,
      percentage: Math.round(percentage * 10) / 10 // تقريب لرقم عشري واحد
    };
  }).filter(item => item.value > 0); // استبعاد العناصر بقيمة صفر
}
