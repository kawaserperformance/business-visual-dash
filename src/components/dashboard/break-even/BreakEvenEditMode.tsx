
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CostsInputView } from "@/components/dashboard/CostsInputView";
import { BusinessParams } from "@/utils/calculationUtils";
import { Save, X } from "lucide-react";
import { toast } from "sonner";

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
  const [params, setParams] = useState<BusinessParams>(businessParams);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpdateParams = (updatedParams: BusinessParams) => {
    setParams(updatedParams);
  };

  const handleSave = () => {
    // التحقق من صحة البيانات قبل الحفظ
    if (params.monthlyFixedCost <= 0) {
      toast.error("التكاليف الثابتة يجب أن تكون أكبر من صفر");
      return;
    }

    if (params.unitDirectCost <= 0) {
      toast.error("تكلفة الوحدة يجب أن تكون أكبر من صفر");
      return;
    }

    // التحقق من صحة قيمة هامش الربح
    if (params.profitMarginPercent <= 0) {
      toast.error("هامش الربح يجب أن يكون أكبر من صفر");
      return;
    }

    setIsSubmitting(true);
    onSave(params);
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
      <CostsInputView 
        businessParams={params} 
        onUpdateParams={handleUpdateParams} 
      />
      
      <div className="flex justify-end gap-2 mt-6">
        <Button 
          variant="outline" 
          onClick={onCancel} 
          className="gap-1"
          disabled={isSubmitting}
        >
          <X size={18} /> إلغاء
        </Button>
        <Button 
          onClick={handleSave} 
          className="gap-1 bg-primary hover:bg-primary/90"
          disabled={isSubmitting}
        >
          <Save size={18} /> حفظ التغييرات
        </Button>
      </div>
    </motion.div>
  );
}
