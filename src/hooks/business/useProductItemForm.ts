
import { useState } from "react";
import { ProductService } from "@/types/business-info";
import { calculateProfitMargin } from "@/components/business-info/form-utils/productCalculator";

interface UseProductItemFormProps {
  initialData: Omit<ProductService, "id">;
  currentItem: ProductService | null;
}

export const useProductItemForm = ({ initialData, currentItem }: UseProductItemFormProps) => {
  const [formData, setFormData] = useState<Omit<ProductService, "id">>(initialData);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updatedData = {
        ...prev,
        [name]: name === "name" || name === "description" ? value : Number(value) || 0
      };
      
      // Auto-calculate profit margin when cost or selling price changes
      if (name === "unitCost" || name === "sellingPrice") {
        const unitCost = name === "unitCost" ? Number(value) || 0 : prev.unitCost;
        const sellingPrice = name === "sellingPrice" ? Number(value) || 0 : prev.sellingPrice;
        
        updatedData.profitMargin = calculateProfitMargin(unitCost, sellingPrice);
      }
      
      return updatedData;
    });
  };

  return {
    formData,
    setFormData,
    handleInputChange
  };
};
