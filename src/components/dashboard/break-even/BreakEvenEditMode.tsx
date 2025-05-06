
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CostsInputView } from "@/components/dashboard/CostsInputView";
import { BusinessParams } from "@/utils/calculationUtils";
import { Save, X, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle as AlertCircleIcon } from "lucide-react";

interface BreakEvenEditModeProps {
  businessParams: BusinessParams;
  onSave: (params: BusinessParams) => void;
  onCancel: () => void;
  validationErrors?: string[];
  isProcessing?: boolean;
}

export function BreakEvenEditMode({ 
  businessParams, 
  onSave, 
  onCancel,
  validationErrors = [],
  isProcessing = false
}: BreakEvenEditModeProps) {
  const [localParams, setLocalParams] = useState<BusinessParams>(businessParams);
  
  // تحديث المعلمات المحلية عند تغير المعلمات الخارجية
  useEffect(() => {
    setLocalParams(businessParams);
  }, [businessParams]);
  
  const handleLocalSave = () => {
    onSave(localParams);
  };
  
  const handleParamUpdate = (updatedParams: BusinessParams) => {
    setLocalParams(updatedParams);
  };

  return (
    <motion.div
      key="edit-mode"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-5 rounded-lg border border-primary/20 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-custom-navy dark:text-white mb-4">تعديل بيانات نقطة التعادل</h2>
      
      {validationErrors.length > 0 && (
        <Alert variant="destructive" className="mb-4 bg-destructive/10 border border-destructive/30">
          <AlertCircleIcon className="h-4 w-4" />
          <AlertDescription>
            {validationErrors[0]}
          </AlertDescription>
        </Alert>
      )}
      
      <CostsInputView 
        businessParams={localParams} 
        onUpdateParams={handleParamUpdate} 
      />
      
      <div className="flex justify-end gap-2 mt-6">
        <Button 
          variant="outline" 
          onClick={onCancel} 
          className="gap-1"
          disabled={isProcessing}
        >
          <X size={18} /> إلغاء
        </Button>
        <Button 
          onClick={handleLocalSave} 
          className="gap-1 bg-primary hover:bg-primary/90"
          disabled={isProcessing}
        >
          <Save size={18} /> {isProcessing ? "جاري الحفظ..." : "حفظ التغييرات"}
        </Button>
      </div>
    </motion.div>
  );
}
