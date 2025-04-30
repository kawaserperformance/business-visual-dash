
import { BudgetRow, ResultMetrics } from "./types";

// For charts
export const COLORS = ['#8B5CF6', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#45B39D', '#F4D03F', '#EC7063'];

// For budget chart data conversion
export const getBudgetChartData = (budgetRows: BudgetRow[]) => {
  return budgetRows
    .filter((row) => row.isActive)
    .map((row) => ({
      name: row.objective,
      value: row.budget,
    }));
};

// For ROI projection data
export const getProjectionData = () => {
  const data = [];
  let budget = 5000;
  
  for (let i = 0; i < 10; i++) {
    const sales = budget * (1.5 + Math.random() * 0.5);
    data.push({
      budget,
      sales,
    });
    budget += 5000;
  }
  
  return data;
};

export const getInsights = (budgetRows: BudgetRow[], totalBudget: number, resultMetrics: ResultMetrics): string[] => {
  const insights: string[] = [];

  // Calculate total results
  const totalResults = budgetRows.reduce((sum, row) => sum + row.results, 0);
  
  // Check budget distribution
  const topChannel = [...budgetRows].sort((a, b) => b.budget - a.budget)[0];
  if (topChannel && topChannel.percentage > 50) {
    insights.push(`تركيز ${topChannel.percentage}% من الميزانية على ${topChannel.objective} قد يشكل خطراً. يفضل توزيع الميزانية بشكل أكثر توازناً.`);
  }
  
  // Check ROAS (Return on Ad Spend)
  const totalSpend = budgetRows.reduce((sum, row) => sum + row.budget, 0);
  const estimatedRevenue = resultMetrics.expectedSales * resultMetrics.conversionValue;
  const roas = estimatedRevenue / totalSpend;
  
  if (roas < 1.5) {
    insights.push(`العائد على الإنفاق الإعلاني (${roas.toFixed(2)}x) منخفض نسبياً. يُنصح بتحسين استهداف الحملات وتقليل تكلفة النتيجة.`);
  } else if (roas > 5) {
    insights.push(`العائد على الإنفاق الإعلاني (${roas.toFixed(2)}x) مرتفع جداً. يمكنك زيادة الميزانية للحصول على المزيد من النتائج.`);
  } else {
    insights.push(`العائد على الإنفاق الإعلاني (${roas.toFixed(2)}x) جيد. استمر في مراقبة الأداء وتحسينه.`);
  }
  
  // Check cost per result
  const avgCostPerResult = totalSpend / totalResults;
  if (avgCostPerResult > 50) {
    insights.push(`متوسط التكلفة لكل نتيجة (${avgCostPerResult.toFixed(2)}) مرتفع. يُنصح بتحسين الاستهداف وتحسين المحتوى الإعلاني لخفض التكلفة.`);
  } else {
    insights.push(`متوسط التكلفة لكل نتيجة (${avgCostPerResult.toFixed(2)}) ضمن المعدلات المقبولة.`);
  }
  
  // Check conversion metrics
  if (resultMetrics.sqlConversion < 0.1) {
    insights.push(`نسبة تحويل العملاء المؤهلين للمبيعات (${(resultMetrics.sqlConversion * 100).toFixed(1)}%) منخفضة. يُنصح بمراجعة عملية التأهيل وتحسين جودة العملاء المحتملين.`);
  }
  
  if (resultMetrics.mqlConversion < 0.2) {
    insights.push(`نسبة تحويل العملاء المؤهلين للتسويق (${(resultMetrics.mqlConversion * 100).toFixed(1)}%) منخفضة. ركز على تحسين محتوى التسويق لجذب عملاء أكثر اهتماماً.`);
  }
  
  // Add general recommendations
  insights.push(`قم بمراجعة أداء الحملات أسبوعياً وخصص 10-15% من الميزانية لاختبار استراتيجيات جديدة.`);
  insights.push(`تأكد من إعداد تتبع التحويلات بشكل صحيح على جميع المنصات لقياس العائد على الاستثمار بدقة.`);
  insights.push(`استخدم استراتيجيات إعادة الاستهداف بين المنصات المختلفة لتحسين معدل التحويل والعائد على الاستثمار.`);
  
  return insights;
};
