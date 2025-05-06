
import React from 'react';
import { DownloadIcon, Edit, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BusinessInformation } from '@/types/business-info';
import { cn } from '@/lib/utils';

interface BreakEvenHeaderProps {
  onExportPDF: () => void;
  isUsingStoredData: boolean;
  businessInfo: BusinessInformation | null;
  isEditMode?: boolean;
  onToggleEditMode?: () => void;
  onSaveChanges?: () => void;
  onCancelEdit?: () => void;
}

export function BreakEvenHeader({ 
  onExportPDF, 
  isUsingStoredData, 
  businessInfo,
  isEditMode = false,
  onToggleEditMode,
  onSaveChanges,
  onCancelEdit
}: BreakEvenHeaderProps) {
  // استخراج اسم النشاط التجاري من بيانات المشروع
  const businessName = businessInfo?.basicInfo?.businessName || "نشاطك التجاري";
  
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-custom-navy dark:text-white">
          تحليل نقطة التعادل
        </h1>
        <p className="text-muted-foreground mt-1">
          {isUsingStoredData 
            ? `تحليل نقطة التعادل لـ ${businessName}`
            : 'استخدم بيانات النشاط التجاري المحفوظة لتحليل أكثر دقة'
          }
        </p>
      </div>
      
      <div className="flex items-center gap-2">
        {isEditMode ? (
          <>
            <Button
              variant="outline" 
              onClick={onCancelEdit}
              className="gap-1"
            >
              <X size={18} /> إلغاء
            </Button>
            <Button
              className={cn(
                "gap-1 bg-primary hover:bg-primary/90",
                "shadow-sm hover:shadow transition-all"
              )}
              onClick={onSaveChanges}
            >
              <Save size={18} /> حفظ
            </Button>
          </>
        ) : (
          <>
            {onToggleEditMode && (
              <Button
                variant="outline"
                onClick={onToggleEditMode}
                className="gap-1"
              >
                <Edit size={18} /> تعديل
              </Button>
            )}
            <Button
              variant="outline"
              onClick={onExportPDF}
              className="gap-1"
            >
              <DownloadIcon size={18} /> تصدير PDF
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
