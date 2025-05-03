
import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ModernProgress from "@/components/ui/modern-progress";
import { InfoTooltipEnhanced } from "@/components/ui/info-tooltip-enhanced";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const isMobile = useIsMobile();
  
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

  // حساب نسبة الإكمال الكلية
  const overallProgress = calculateOverallProgress();
  
  return (
    <div className="space-y-4 mt-6">
      {/* مؤشر التقدم العام مع نصائح */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">إكمال البيانات</span>
            <InfoTooltipEnhanced 
              content="يوضح هذا المؤشر مستوى اكتمال بيانات نشاطك التجاري. كلما زادت نسبة الإكمال، كانت التحليلات والتوقعات أكثر دقة."
              examples={[
                "إكمال 50% يعني أن نصف الحقول المهمة مُعبأة",
                "إكمال 100% يعني أن كل الحقول المهمة تم تعبئتها"
              ]}
              maxWidth="md"
            />
          </div>
          <span className={`text-sm font-medium ${overallProgress >= 80 ? 'text-green-500' : ''}`}>
            {overallProgress}%
          </span>
        </div>
        
        <ModernProgress 
          value={overallProgress} 
          showPercentage={false}
          variant={overallProgress >= 80 ? "success" : overallProgress >= 50 ? "warning" : "default"}
          animated={overallProgress < 100}
          size="md"
        />
      </div>
      
      <div className={`flex ${isMobile ? 'flex-col gap-4' : 'justify-between items-center'}`}>
        {/* زر للتبويب السابق */}
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={isFirstTab}
          className={`flex items-center gap-2 ${isMobile ? 'w-full justify-center' : ''}`}
        >
          <ChevronRight className="h-4 w-4" />
          <span>السابق</span>
          {prevTab && !isMobile && (
            <span className="text-muted-foreground text-xs">
              ({tabsLabels[prevTab]})
            </span>
          )}
        </Button>
        
        {/* إظهار الموقع الحالي */}
        <div className={`text-sm text-muted-foreground ${isMobile ? 'text-center' : ''}`}>
          {currentTabIndex + 1} / {tabsOrder.length}
          {isMobile && (
            <div className="text-xs mt-1">
              القسم الحالي: {tabsLabels[activeTab]}
            </div>
          )}
        </div>
        
        {/* زر للتبويب التالي */}
        <Button
          variant="outline"
          onClick={handleNext}
          disabled={isLastTab}
          className={`flex items-center gap-2 ${isMobile ? 'w-full justify-center' : ''}`}
        >
          {nextTab && !isMobile && (
            <span className="text-muted-foreground text-xs">
              ({tabsLabels[nextTab]})
            </span>
          )}
          <span>التالي</span>
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
      
      {/* عرض حالة إكمال كل قسم في وضع سطح المكتب فقط */}
      {!isMobile && (
        <div className="mt-6 grid grid-cols-6 gap-2">
          {tabsOrder.map(tab => (
            <div 
              key={tab} 
              className={`text-center ${activeTab === tab ? 'font-semibold' : ''}`}
            >
              <div className="text-xs text-muted-foreground mb-1">{tabsLabels[tab]}</div>
              <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${tabsCompletionStatus[tab] >= 80 ? 'bg-green-500' : 'bg-blue-500'}`}
                  style={{width: `${tabsCompletionStatus[tab]}%`}}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

