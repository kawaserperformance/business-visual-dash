
import { BudgetRow } from "./types";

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
