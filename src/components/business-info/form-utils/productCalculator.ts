
import { ProductService } from "@/types/business-info";

export const calculateProductAverages = (items: ProductService[]) => {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      averageUnitCost: 0,
      averageSellingPrice: 0,
      averageProfitMargin: 0
    };
  }
  
  const avgUnitCost = items.reduce((sum, item) => sum + (item.unitCost || 0), 0) / items.length;
  const avgSellingPrice = items.reduce((sum, item) => sum + (item.sellingPrice || 0), 0) / items.length;
  const avgProfitMargin = items.reduce((sum, item) => sum + (item.profitMargin || 0), 0) / items.length;
  
  return {
    averageUnitCost: parseFloat(avgUnitCost.toFixed(2)),
    averageSellingPrice: parseFloat(avgSellingPrice.toFixed(2)),
    averageProfitMargin: parseFloat(avgProfitMargin.toFixed(2))
  };
};

export const calculateProfitMargin = (unitCost: number, sellingPrice: number): number => {
  if (unitCost >= 0 && sellingPrice > 0) {
    const margin = ((sellingPrice - unitCost) / sellingPrice) * 100;
    return parseFloat(margin.toFixed(2));
  }
  return 0;
};
