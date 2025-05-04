
import React from "react";
import { Button } from "@/components/ui/button";

interface FormActionsProps {
  isSubmitting: boolean;
  onToggleAdvanced: () => void;
  showAdvanced: boolean;
}

export const FormActions: React.FC<FormActionsProps> = ({
  isSubmitting,
  onToggleAdvanced,
  showAdvanced
}) => {
  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={onToggleAdvanced}
      >
        {showAdvanced ? "إخفاء الخيارات المتقدمة" : "إظهار الخيارات المتقدمة"}
      </Button>
      
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "جاري الحفظ..." : "حفظ البيانات"}
        </Button>
      </div>
    </>
  );
};
