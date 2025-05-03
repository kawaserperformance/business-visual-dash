
import React from "react";
import { Button } from "@/components/ui/button";
import { ModernProgress } from "@/components/ui/modern-progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";

interface TabNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabsOrder: string[];
  tabsLabels: Record<string, string>;
  tabsCompletionStatus: Record<string, number>;
  compactMode?: boolean;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  setActiveTab,
  tabsOrder,
  tabsLabels,
  tabsCompletionStatus,
  compactMode = false
}) => {
  const isMobile = useMediaQuery("(max-width: 640px)");
  
  const activeTabIndex = tabsOrder.indexOf(activeTab);
  const isFirstTab = activeTabIndex === 0;
  const isLastTab = activeTabIndex === tabsOrder.length - 1;

  const handlePrevious = () => {
    if (!isFirstTab) {
      setActiveTab(tabsOrder[activeTabIndex - 1]);
    }
  };

  const handleNext = () => {
    if (!isLastTab) {
      setActiveTab(tabsOrder[activeTabIndex + 1]);
    }
  };

  // تحديد نوع المؤشر بناءً على نسبة الإكمال
  const getProgressVariant = (value: number) => {
    if (value >= 80) return "success";
    if (value >= 50) return "warning";
    return "default";
  };
  
  // حساب نسبة الإكمال الإجمالية
  const calculateTotalCompletion = () => {
    // تخطي تبويب الملخص لأنه دائمًا 100٪
    const tabs = tabsOrder.filter(tab => tab !== "summary");
    
    // إذا لم يكن لدينا تبويبات، أرجع صفر
    if (tabs.length === 0) return 0;
    
    // حساب متوسط نسبة الإكمال
    const sum = tabs.reduce((acc, tab) => acc + (tabsCompletionStatus[tab] || 0), 0);
    return Math.round(sum / tabs.length);
  };

  // الحصول على متوسط الإكمال العام
  const totalCompletionPercentage = calculateTotalCompletion();

  return (
    <div className={`${compactMode ? 'mt-2' : 'mt-6'} space-y-3`}>
      {/* شريط التقدم */}
      {!compactMode && (
        <div className="w-full">
          <div className="flex justify-between items-center mb-1">
            <div className="text-xs font-medium">اكتمال بيانات النشاط التجاري</div>
            <div className="text-xs font-medium">{totalCompletionPercentage}%</div>
          </div>
          <ModernProgress 
            value={totalCompletionPercentage} 
            variant={getProgressVariant(totalCompletionPercentage)} 
            size="md" 
            animated={totalCompletionPercentage < 100}
          />
        </div>
      )}
      
      {/* أزرار التنقل */}
      <div className="flex justify-between items-center mt-2">
        {/* زر الرجوع للخلف */}
        <Button
          variant="outline"
          size={isMobile ? "sm" : "default"}
          onClick={handlePrevious}
          disabled={isFirstTab}
          className={`flex items-center gap-1 ${compactMode ? 'px-2 py-1 h-8' : ''}`}
        >
          <ChevronRight className="h-4 w-4" />
          {!compactMode && <span>السابق</span>}
          {!isFirstTab && !compactMode && (
            <span className="text-muted-foreground mr-1">
              ({tabsLabels[tabsOrder[activeTabIndex - 1]]})
            </span>
          )}
        </Button>
        
        {/* معلومات التبويب الحالي في الوضع المكثف */}
        {compactMode && (
          <div className="flex flex-col items-center">
            <div className="text-xs text-muted-foreground">اكتمال القسم الحالي</div>
            <div className="flex items-center gap-1">
              <ModernProgress 
                value={tabsCompletionStatus[activeTab]} 
                variant={getProgressVariant(tabsCompletionStatus[activeTab])} 
                size="xs" 
                className="w-16"
              />
              <span className="text-xs font-medium">{tabsCompletionStatus[activeTab]}%</span>
            </div>
          </div>
        )}
        
        {/* زر الانتقال للأمام */}
        <Button
          variant="outline"
          size={isMobile ? "sm" : "default"}
          onClick={handleNext}
          disabled={isLastTab}
          className={`flex items-center gap-1 ${compactMode ? 'px-2 py-1 h-8' : ''}`}
        >
          {!compactMode && <span>التالي</span>}
          {!isLastTab && !compactMode && (
            <span className="text-muted-foreground mr-1">
              ({tabsLabels[tabsOrder[activeTabIndex + 1]]})
            </span>
          )}
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
