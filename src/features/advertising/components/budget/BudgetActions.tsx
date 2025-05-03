
import React from "react";
import { Button } from "@/components/ui/button";
import { Save, Download, Languages } from "lucide-react";

interface BudgetActionsProps {
  onSaveClick: () => void;
  onExportArabicClick: () => void;
  onExportEnglishClick: () => void;
  onResetClick: () => void;
}

export const BudgetActions: React.FC<BudgetActionsProps> = ({ 
  onSaveClick, 
  onExportArabicClick, 
  onExportEnglishClick, 
  onResetClick 
}) => {
  return (
    <div className="flex flex-wrap gap-4 justify-between items-center">
      <div className="space-x-2 rtl:space-x-reverse">
        <Button onClick={onSaveClick} variant="outline" className="gap-2">
          <Save size={16} />
          حفظ الخطة
        </Button>
        <Button onClick={onExportArabicClick} variant="outline" className="gap-2">
          <Download size={16} />
          تصدير PDF (عربي)
        </Button>
        <Button onClick={onExportEnglishClick} variant="outline" className="gap-2">
          <Languages size={16} />
          تصدير PDF (إنجليزي)
        </Button>
        <Button onClick={onResetClick} variant="outline" className="gap-2 border-red-200 hover:border-red-300">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="lucide lucide-calculator"
          >
            <rect width="16" height="20" x="4" y="2" rx="2" />
            <line x1="8" x2="16" y1="6" y2="6" />
            <line x1="16" x2="16" y1="14" y2="18" />
            <path d="M16 10h.01" />
            <path d="M12 10h.01" />
            <path d="M8 10h.01" />
            <path d="M12 14h.01" />
            <path d="M8 14h.01" />
            <path d="M12 18h.01" />
            <path d="M8 18h.01" />
          </svg>
          إعادة تعيين
        </Button>
      </div>
    </div>
  );
};
