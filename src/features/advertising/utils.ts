
import { BudgetRow, ResultMetrics } from "./types";

// Generate chart data for budget distribution
export const getBudgetChartData = (budgetRows: BudgetRow[]) => {
  return budgetRows
    .filter(row => row.isActive)
    .map(row => ({
      name: row.objective,
      value: row.budget
    }));
};

// Generate projection data for different budget levels
export const getProjectionData = () => {
  const baselineSales = 9936000;
  const baselineBudget = 300000;
  
  return [
    { budget: baselineBudget * 0.5, sales: baselineSales * 0.4 },
    { budget: baselineBudget * 0.75, sales: baselineSales * 0.7 },
    { budget: baselineBudget, sales: baselineSales },
    { budget: baselineBudget * 1.25, sales: baselineSales * 1.2 },
    { budget: baselineBudget * 1.5, sales: baselineSales * 1.35 }
  ];
};

// Generate insights based on current data
export const getInsights = (budgetRows: BudgetRow[], totalBudget: number, totalResults: ResultMetrics) => {
  const insights = [];
  
  // Check budget distribution
  const highestBudgetRow = [...budgetRows]
    .filter(row => row.isActive)
    .sort((a, b) => b.budget - a.budget)[0];
    
  if (highestBudgetRow && highestBudgetRow.percentage > 50) {
    insights.push(`${highestBudgetRow.percentage}% من الميزانية مخصصة للهدف "${highestBudgetRow.objective}". قد ترغب في توزيع أكثر توازناً.`);
  }
  
  // Check CPM efficiency
  const highCpmRows = budgetRows.filter(row => row.isActive && row.cpm > 10);
  if (highCpmRows.length > 0) {
    insights.push("بعض أهدافك لديها تكلفة ظهور مرتفعة. قد ترغب في تحسين استهداف هذه الحملات.");
  }
  
  // Check lead costs
  const leadRow = budgetRows.find(row => row.objective === "Leads" && row.isActive);
  if (leadRow && leadRow.costPerResult > 60) {
    insights.push("تكلفة الحصول على العملاء المحتملين مرتفعة. فكر في تحسين صفحات الهبوط أو الاستهداف.");
  }

  // Budget recommendation
  const salesRatio = totalResults.expectedSales > 0 ? (totalBudget / totalResults.expectedSales) : 0;
  if (salesRatio < 0.02) {
    insights.push("نسبة الإنفاق من المبيعات منخفضة. قد ترغب في زيادة الميزانية لتحقيق نمو أكبر.");
  } else if (salesRatio > 0.05) {
    insights.push("نسبة الإنفاق من المبيعات مرتفعة. فكر في كيفية تحسين كفاءة الحملات.");
  }

  return insights.length ? insights : ["بناءً على البيانات الحالية، يبدو أن توزيع الميزانية الخاص بك متوازن. استمر في مراقبة الأداء وإجراء تعديلات عند الحاجة."];
};

export const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];
