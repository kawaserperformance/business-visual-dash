
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CostsInputView } from "@/components/dashboard/CostsInputView";
import { BusinessParams } from "@/utils/calculationUtils";
import { Save, X } from "lucide-react";

interface BreakEvenEditModeProps {
  businessParams: BusinessParams;
  onSave: (params: BusinessParams) => void;
  onCancel: () => void;
}

export function BreakEvenEditMode({ 
  businessParams, 
  onSave, 
  onCancel 
}: BreakEvenEditModeProps) {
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
      <CostsInputView 
        businessParams={businessParams} 
        onUpdateParams={onSave} 
      />
      
      <div className="flex justify-end gap-2 mt-6">
        <Button 
          variant="outline" 
          onClick={onCancel} 
          className="gap-1"
        >
          <X size={18} /> إلغاء
        </Button>
        <Button 
          onClick={() => onSave(businessParams)} 
          className="gap-1 bg-primary hover:bg-primary/90"
        >
          <Save size={18} /> حفظ التغييرات
        </Button>
      </div>
    </motion.div>
  );
}
