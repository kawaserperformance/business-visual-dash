
import React from "react";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  Download, 
  Upload, 
  Save, 
  AlertCircle,
  WifiOff,
  CheckCircle2,
  Database
} from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ModernProgress } from "@/components/ui/modern-progress";
import { InfoTooltipEnhanced } from "@/components/ui/info-tooltip-enhanced";
import { Badge } from "@/components/ui/badge";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";

interface BusinessInfoHeaderProps {
  onSave: () => void;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  completionPercentage?: number;
  lastSaveTime?: Date | null;
  isOnline?: boolean;
  hasPendingChanges?: boolean;
}

export function BusinessInfoHeader({ 
  onSave, 
  onExport, 
  onImport,
  completionPercentage = 0,
  lastSaveTime,
  isOnline = true,
  hasPendingChanges = false
}: BusinessInfoHeaderProps) {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const isSmallMobile = useMediaQuery("(max-width: 480px)");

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

  // وصف حالة الاتصال
  const getConnectionDescription = () => {
    if (!isOnline) {
      return "أنت غير متصل بالإنترنت. سيتم حفظ التغييرات محلياً ومزامنتها عند استعادة الاتصال.";
    }
    
    if (hasPendingChanges) {
      return "هناك تغييرات لم تتم مزامنتها مع السيرفر بعد. انقر على 'حفظ' لمزامنتها.";
    }
    
    return "البيانات متزامنة تماماً مع السيرفر.";
  };

  // مؤشر حالة الاتصال
  const getConnectionStatus = () => {
    if (!isOnline) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 cursor-help">
                <WifiOff className="h-3 w-3" />
                <span className="text-xs">غير متصل</span>
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom" align="start" className="max-w-xs bg-amber-50 text-amber-900 border-amber-200">
              {getConnectionDescription()}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }
    
    if (hasPendingChanges) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 text-blue-500 dark:text-blue-400 cursor-help">
                <AlertCircle className="h-3 w-3" />
                <span className="text-xs">بانتظار المزامنة</span>
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom" align="start" className="max-w-xs bg-blue-50 text-blue-900 border-blue-200">
              {getConnectionDescription()}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }
    
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1 text-green-500 dark:text-green-400 cursor-help">
              <CheckCircle2 className="h-3 w-3" />
              <span className="text-xs">متزامن</span>
            </div>
          </TooltipTrigger>
          <TooltipContent side="bottom" align="start" className="max-w-xs bg-green-50 text-green-900 border-green-200">
            {getConnectionDescription()}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  // تصميم زر الحفظ حسب حالة الاتصال والتغييرات المعلقة
  const getSaveButtonVariant = () => {
    if (!isOnline) return "outline";
    if (hasPendingChanges) return "default";
    return "outline";
  };

  const getSaveButtonLabel = () => {
    if (!isOnline) return "حفظ محلي";
    if (hasPendingChanges) return "حفظ ومزامنة";
    return "حفظ";
  };

  return (
    <DashboardHeader
      heading="بيانات النشاط التجاري"
      subheading="أدخل معلومات النشاط التجاري الخاص بك بدقة للحصول على تحليلات أفضل"
      icon={<Database className="ml-2 h-5 w-5" />}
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
            <div className="w-full">
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center">
                  <span className="text-xs">اكتمال البيانات</span>
                  <InfoTooltipEnhanced 
                    content="مؤشر يوضح مدى اكتمال بيانات النشاط التجاري الخاص بك" 
                    icon="info" 
                    className="mr-1" 
                  />
                </div>
                <span className="text-xs font-medium">
                  {completionPercentage}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ModernProgress 
                  value={completionPercentage} 
                  size="sm" 
                  variant={getCompletionVariant()} 
                  animated={completionPercentage < 100}
                />
                {!isMobile && completionPercentage === 100 && (
                  <Badge variant="success" className="h-5 text-[10px]">
                    مكتمل
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )}
        
        <div className={`flex flex-col ${isMobile ? 'gap-1' : 'gap-2'}`}>
          {lastSaveTime && (
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              {formatLastSaveTime()}
              <InfoTooltipEnhanced 
                content="آخر مرة تم حفظ بيانات النشاط التجاري" 
                icon="info"
                className="mr-1" 
              />
            </div>
          )}
          
          {/* إضافة مؤشر حالة الاتصال */}
          {getConnectionStatus()}
        </div>
      </div>
      
      <div className={`flex ${isSmallMobile ? 'flex-col w-full space-y-2' : isMobile ? 'grid grid-cols-3 gap-2 w-full' : 'flex-row gap-2'}`}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => document.getElementById("import-file")?.click()}
          className="flex items-center gap-1"
        >
          <Upload className="h-4 w-4 ml-1" />
          {!isSmallMobile && "استيراد"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onExport}
          className="flex items-center gap-1"
        >
          <Download className="h-4 w-4 ml-1" />
          {!isSmallMobile && "تصدير"}
        </Button>
        <Button
          variant={getSaveButtonVariant()}
          size="sm"
          onClick={onSave}
          className="flex items-center gap-1"
        >
          <Save className="h-4 w-4 ml-1" />
          {!isSmallMobile && getSaveButtonLabel()}
        </Button>
      </div>
    </DashboardHeader>
  );
}
