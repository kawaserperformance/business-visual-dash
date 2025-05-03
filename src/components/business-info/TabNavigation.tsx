
import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ModernProgress from "@/components/ui/modern-progress";

interface TabNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabsOrder: string[];
  tabsLabels: Record<string, string>;
  tabsCompletionStatus: Record<string, number>;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  setActiveTab,
  tabsOrder,
  tabsLabels,
  tabsCompletionStatus
}) => {
  // تحديد موقع التبويب الحالي وحساب التبويب التالي والسابق
  const currentTabIndex = tabsOrder.indexOf(activeTab);
  const isFirstTab = currentTabIndex === 0;
  const isLastTab = currentTabIndex === tabsOrder.length - 1;
  
  // حساب التبويب التالي والسابق
  const nextTab = !isLastTab ? tabsOrder[currentTabIndex + 1] : null;
  const prevTab = !isFirstTab ? tabsOrder[currentTabIndex - 1] : null;
  
  // حساب نسبة الإكمال الكلية
  const calculateOverallProgress = () => {
    if (Object.keys(tabsCompletionStatus).length === 0) return 0;
    
    const totalProgress = Object.values(tabsCompletionStatus).reduce((sum, val) => sum + val, 0);
    return Math.round(totalProgress / Object.keys(tabsCompletionStatus).length);
  };
  
  // التنقل إلى التبويب التالي
  const handleNext = () => {
    if (nextTab) {
      setActiveTab(nextTab);
    }
  };
  
  // التنقل إلى التبويب السابق
  const handlePrevious = () => {
    if (prevTab) {
      setActiveTab(prevTab);
    }
  };
  
  return (
    <div className="space-y-4 mt-6">
      {/* مؤشر التقدم العام */}
      <div className="mb-4">
        <ModernProgress 
          value={calculateOverallProgress()} 
          label="إكمال البيانات"
          showPercentage 
          variant={calculateOverallProgress() >= 80 ? "success" : "default"}
          animated={calculateOverallProgress() < 100}
          size="md"
        />
      </div>
      
      <div className="flex justify-between items-center">
        {/* زر للتبويب السابق */}
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={isFirstTab}
          className="flex items-center gap-2"
        >
          <ChevronRight className="h-4 w-4" />
          <span>السابق</span>
          {prevTab && (
            <span className="text-muted-foreground text-xs">
              ({tabsLabels[prevTab]})
            </span>
          )}
        </Button>
        
        {/* إظهار الموقع الحالي */}
        <div className="text-sm text-muted-foreground">
          {currentTabIndex + 1} / {tabsOrder.length}
        </div>
        
        {/* زر للتبويب التالي */}
        <Button
          variant="outline"
          onClick={handleNext}
          disabled={isLastTab}
          className="flex items-center gap-2"
        >
          {nextTab && (
            <span className="text-muted-foreground text-xs">
              ({tabsLabels[nextTab]})
            </span>
          )}
          <span>التالي</span>
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
