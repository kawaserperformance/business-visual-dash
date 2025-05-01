
import { BudgetRow, ResultMetrics } from "../types";

// Colors used for charts
export const COLORS = ['#8B5CF6', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#45B39D', '#F4D03F', '#EC7063'];

// Generate projection data for ROI chart
export const getProjectionData = () => {
  const data = [];
  for (let i = 5000; i <= 50000; i += 5000) {
    const sales = i * (1.5 + Math.random() * 0.8); // Random multiplier between 1.5 and 2.3
    data.push({
      budget: i,
      sales: sales,
    });
  }
  return data;
};

// Get budget chart data for pie charts
export const getBudgetChartData = (budgetRows: BudgetRow[]) => {
  const platformData: { [key: string]: number } = {};
  
  budgetRows.forEach(row => {
    if (!platformData[row.platformName]) {
      platformData[row.platformName] = 0;
    }
    platformData[row.platformName] += row.budget;
  });
  
  return Object.entries(platformData).map(([name, value]) => ({ name, value }));
};

// Generate insights based on budget allocation
export const getInsights = (
  budgetRows: BudgetRow[],
  totalBudget: number,
  totalResults: ResultMetrics
): string[] => {
  const insights: string[] = [];
  
  // Total platform distribution
  const platformBudgets: { [key: string]: number } = {};
  budgetRows.forEach(row => {
    if (!platformBudgets[row.platform]) {
      platformBudgets[row.platform] = 0;
    }
    platformBudgets[row.platform] += row.budget;
  });
  
  // Check platform distribution
  if (Object.keys(platformBudgets).length < 3) {
    insights.push("يُنصح بتوزيع الميزانية على 3 منصات على الأقل لتنويع استراتيجيتك التسويقية");
  }
  
  // Check funnel stage distribution
  const funnelStages: { [key: string]: number } = { tofu: 0, mofu: 0, bofu: 0 };
  budgetRows.forEach(row => {
    funnelStages[row.funnelStage] += row.budget;
  });
  
  const tofuPercentage = (funnelStages.tofu / totalBudget) * 100;
  const mofuPercentage = (funnelStages.mofu / totalBudget) * 100;
  const bofuPercentage = (funnelStages.bofu / totalBudget) * 100;
  
  if (tofuPercentage < 30) {
    insights.push("نسبة الميزانية المخصصة للوعي بالعلامة التجارية (TOFU) منخفضة، قد يؤثر ذلك على وصولك للجمهور الجديد");
  }
  
  if (bofuPercentage > 40) {
    insights.push("نسبة الميزانية المخصصة للتحويلات (BOFU) مرتفعة جداً، تأكد من وجود جمهور كافٍ يمكن تحويله");
  }
  
  // Platform-specific insights
  Object.entries(platformBudgets).forEach(([platform, budget]) => {
    const percentage = (budget / totalBudget) * 100;
    if (percentage > 50) {
      insights.push(`تركيز ${percentage.toFixed(1)}% من ميزانيتك على ${platform} قد يشكل خطر في حال تغيير خوارزميات المنصة`);
    }
  });
  
  // General insights
  insights.push("وزع ميزانيتك بين مراحل المسار التسويقي بالتناسب مع دورة الشراء");
  insights.push("قم بتخصيص 10-15% من الميزانية لاختبار أفكار إعلانية جديدة");
  insights.push("استخدم إعادة الاستهداف للجمهور بين المنصات المختلفة لزيادة الفعالية");
  
  return insights;
};
