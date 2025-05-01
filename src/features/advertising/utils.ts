
import { BudgetRow, ResultMetrics } from "./types/index";

export const COLORS = ['#8B5CF6', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#45B39D', '#F4D03F', '#EC7063'];

export const getBudgetChartData = (rows: BudgetRow[]) => {
  const data = rows.reduce((acc: any[], row) => {
    const existingItem = acc.find(item => item.name === row.objective);
    if (existingItem) {
      existingItem.value += row.budget;
    } else {
      acc.push({
        name: row.objective,
        value: row.budget
      });
    }
    return acc;
  }, []);

  return data;
};

export const getInsights = (
  budgetRows: BudgetRow[], 
  totalBudget: number, 
  resultMetrics: ResultMetrics
): string[] => {
  const insights: string[] = [];
  
  // Platform specific insights
  const platforms = new Map<string, BudgetRow[]>();
  budgetRows.forEach(row => {
    if (row.platform && row.platformName) {
      if (!platforms.has(row.platform)) {
        platforms.set(row.platform, []);
      }
      platforms.get(row.platform)?.push(row);
    }
  });
  
  // Check for platform distribution
  if (platforms.size === 1) {
    insights.push("التركيز على منصة واحدة فقط قد يزيد من مخاطر الاعتماد على مصدر واحد للعملاء");
  }
  
  if (platforms.size > 3) {
    insights.push("توزيع الميزانية على عدد كبير من المنصات قد يؤدي إلى تشتت الجهود، فكر في تركيز الاستثمار");
  }
  
  // Check for funnel stage distribution
  const funnelStages = new Map<string, number>();
  budgetRows.forEach(row => {
    if (row.funnelStage) {
      const currentValue = funnelStages.get(row.funnelStage) || 0;
      funnelStages.set(row.funnelStage, currentValue + row.budget);
    }
  });
  
  const tofuBudget = funnelStages.get("tofu") || 0;
  const mofuBudget = funnelStages.get("mofu") || 0;
  const bofuBudget = funnelStages.get("bofu") || 0;
  
  const tofuPercentage = (tofuBudget / totalBudget) * 100;
  const mofuPercentage = (mofuBudget / totalBudget) * 100;
  const bofuPercentage = (bofuBudget / totalBudget) * 100;
  
  if (tofuPercentage < 30) {
    insights.push("ميزانية مرحلة الوعي (TOFU) منخفضة نسبياً، قد تواجه صعوبة في جذب عملاء جدد");
  }
  
  if (bofuPercentage < 20) {
    insights.push("ميزانية مرحلة التحويل (BOFU) منخفضة، قد تخسر فرصاً للتحويل");
  }
  
  if (bofuPercentage > 50) {
    insights.push("ميزانية مرحلة التحويل (BOFU) مرتفعة جداً، تأكد من وجود جمهور كافٍ في المراحل العليا من المسار");
  }
  
  // Add general insights
  insights.push("قم بتحليل أداء الحملات بشكل أسبوعي وإعادة توزيع الميزانية بناءً على النتائج");
  insights.push("استثمر في تحسين الصفحات المقصودة للحصول على معدلات تحويل أفضل");
  insights.push("اختبر إعلانات وجماهير مختلفة لتحسين أداء الحملات");
  insights.push("استخدم إعادة الاستهداف للجمهور الذي تفاعل مع إعلاناتك لزيادة معدل التحويل");
  
  // ROI insights
  const totalCost = totalBudget;
  const totalValue = resultMetrics.expectedSales * resultMetrics.conversionValue;
  const roi = ((totalValue - totalCost) / totalCost) * 100;
  
  if (roi < 0) {
    insights.push("العائد على الاستثمار المتوقع سلبي، يجب مراجعة استراتيجية الإنفاق أو تحسين عملية التحويل");
  } else if (roi < 100) {
    insights.push("العائد على الاستثمار المتوقع مقبول ولكن يمكن تحسينه من خلال استهداف أفضل أو تحسين محتوى الإعلان");
  } else {
    insights.push("العائد على الاستثمار المتوقع جيد، استمر في تحسين الأداء لتعظيم النتائج");
  }
  
  return insights;
};

export const getProjectionData = () => {
  // Sample projection data for ROI visualization
  const data = [];
  const baselineROI = 2.5; // Example: For each 1 spent, expect 2.5 return
  const maxBudget = 50000;
  const steps = 10;

  for (let i = 0; i <= steps; i++) {
    const budget = (maxBudget / steps) * i;
    // Diminishing returns formula (simplified)
    const roi = baselineROI * (1 - 0.3 * (i / steps));
    data.push({
      budget: budget,
      sales: budget * roi,
    });
  }

  return data;
};
