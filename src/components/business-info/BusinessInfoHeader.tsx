
import React from "react";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  Download, 
  Upload, 
  Save, 
  AlertCircle
} from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ModernProgress } from "@/components/ui/modern-progress";

interface BusinessInfoHeaderProps {
  onSave: () => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  completionPercentage?: number;
  lastSaveTime?: Date | null;
}

export function BusinessInfoHeader({ 
  onSave, 
  onExport, 
  onImport,
  completionPercentage = 0,
  lastSaveTime 
}: BusinessInfoHeaderProps) {
  const isMobile = useMediaQuery("(max-width: 640px)");

  // تنسيق وقت آخر حفظ
  const formatLastSaveTime = () => {
    if (!lastSaveTime) return "لم يتم الحفظ بعد";
    
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - lastSaveTime.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return "تم الحفظ للتو";
    if (diffMinutes < 60) return `تم الحفظ منذ ${diffMinutes} دقيقة`;
    
    const hours = Math.floor(diffMinutes / 60);
    if (hours < 24) return `تم الحفظ منذ ${hours} ساعة`;
    
    const days = Math.floor(hours / 24);
    return `تم الحفظ منذ ${days} يوم`;
  };

  // اختيار لون حسب نسبة الإكمال
  const getCompletionVariant = () => {
    if (completionPercentage >= 80) return "success";
    if (completionPercentage >= 50) return "warning";
    return "default";
  };

  return (
    <DashboardHeader
      heading="بيانات النشاط التجاري"
      subheading="أدخل معلومات النشاط التجاري الخاص بك بدقة للحصول على تحليلات أفضل"
    >
      {/* نظام تحميل الملفات المخفي */}
      <input
        type="file"
        id="import-file"
        className="hidden"
        accept="application/json"
        onChange={onImport}
      />
      
      {/* عرض نسبة الإكمال والتاريخ في تنسيق أفقي */}
      <div className={`flex ${isMobile ? 'flex-col space-y-2' : 'flex-row items-center gap-4'} ml-2`}>
        {completionPercentage > 0 && (
          <div className="flex items-center gap-2 min-w-40">
            <ModernProgress 
              value={completionPercentage} 
              size="sm" 
              variant={getCompletionVariant()} 
              animated={completionPercentage < 100}
            />
            <span className="text-xs font-medium">
              {completionPercentage}%
            </span>
          </div>
        )}
        
        {lastSaveTime && (
          <div className="text-xs text-muted-foreground">
            {formatLastSaveTime()}
          </div>
        )}
      </div>
      
      <div className={`flex ${isMobile ? 'flex-col w-full space-y-2' : 'flex-row'} gap-2`}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => document.getElementById("import-file")?.click()}
        >
          <Upload className="h-4 w-4 ml-2" />
          استيراد
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onExport}
        >
          <Download className="h-4 w-4 ml-2" />
          تصدير
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={onSave}
        >
          <Save className="h-4 w-4 ml-2" />
          حفظ
        </Button>
      </div>
    </DashboardHeader>
  );
}
