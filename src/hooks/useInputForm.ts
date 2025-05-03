import { useState, useEffect } from "react";
import { BusinessParams } from "@/utils/calculationUtils";
import { useToast } from "@/hooks/use-toast";

interface UseInputFormProps {
  businessParams: BusinessParams;
  onUpdateParams?: (params: BusinessParams) => void;
  saveAllData?: () => Promise<void>;
  updateBusinessParams?: (params: BusinessParams) => void;
}

export function useInputForm({
  businessParams: externalParams,
  onUpdateParams,
  saveAllData,
  updateBusinessParams
}: UseInputFormProps) {
  const { toast } = useToast();
  const [localParams, setLocalParams] = useState<BusinessParams>(externalParams);

  // Update local params when external params change
  useEffect(() => {
    setLocalParams(externalParams);
  }, [externalParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Parse the path using dot notation (e.g., "marketingCosts.advertisingCost")
    const path = name.split(".");
    
    if (path.length === 1) {
      setLocalParams((prev) => ({
        ...prev,
        [name]: parseFloat(value) || 0,
      }));
    } else if (path.length === 2 && path[0] === "marketingCosts") {
      setLocalParams((prev) => ({
        ...prev,
        marketingCosts: {
          ...prev.marketingCosts,
          [path[1]]: parseFloat(value) || 0,
        },
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // If external update handler provided, use it
    if (onUpdateParams) {
      onUpdateParams(localParams);
    } else if (updateBusinessParams) {
      // Otherwise update via context
      updateBusinessParams(localParams);
      toast({
        title: "تم تحديث البيانات",
        description: "تم تحديث حسابات المشروع بنجاح وتطبيق التغييرات على جميع التقارير.",
      });
      
      // Save data to database
      if (saveAllData) {
        saveAllData();
      }
    }
  };
  
  return {
    localParams,
    handleInputChange,
    handleSubmit
  };
}
