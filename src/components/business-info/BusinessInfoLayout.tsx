
import React, { useEffect } from "react";
import { Outlet, useNavigate, useLocation, NavLink } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { useBusinessSave } from "@/hooks/business/useBusinessSave";
import { useBusinessImportExport } from "@/hooks/business/useBusinessImportExport";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { WifiOff, InfoIcon, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { notification, NotificationIds } from "@/utils/notification";
import { useDebouncedNotification } from "@/hooks/useDebouncedNotification";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

export function BusinessInfoLayout() {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const navigate = useNavigate();
  const location = useLocation();
  const { debouncedNotify } = useDebouncedNotification();
  
  const {
    businessInfo,
    isLoading,
    hasPendingChanges,
    isOnline,
    updateBusinessInfo,
  } = useBusinessContext();
  
  const { handleSave, lastSaveTime, cleanup, scheduleAutoSave } = useBusinessSave();
  const { handleExport, handleImport } = useBusinessImportExport();
  
  // Calculate completion percentage for each section
  const getCompletionData = () => {
    if (!businessInfo) return {
      totalPercentage: 0,
      sections: {}
    };
    
    const sections = {
      "basic-info": calculateSectionCompletion(businessInfo.basicInfo, [
        "businessName", "industry", "description", "foundedDate", 
        "employeesCount", "location", "contactInfo.email"
      ]),
      "products-services": calculateSectionCompletion(businessInfo.productsServices, [
        "items", "averageUnitCost", "averageSellingPrice", "averageProfitMargin"
      ]),
      "market-info": calculateSectionCompletion(businessInfo.marketInfo, [
        "targetMarket", "marketSize", "competitors", "marketShare", "marketGrowthRate", "targetAudience"
      ]),
      "financial-plan": calculateSectionCompletion(businessInfo.financialPlan, [
        "monthlyFixedCost", "monthlyVariableCostMargin", "expectedMonthlyUnits",
        "expectedRevenueGrowth", "initialInvestment", "breakEvenTimeframe"
      ]),
      "marketing-strategy": calculateSectionCompletion(businessInfo.marketingStrategy, [
        "channels", "marketingBudget", "advertisingCostPercentage", 
        "contentProductionCost", "influencerMarketingCost", "marketingTeamCost"
      ])
    };
    
    // Calculate overall percentage
    const totalValues = Object.values(sections) as number[];
    const totalPercentage = totalValues.length > 0 ? 
      Math.round(totalValues.reduce((sum, value) => sum + value, 0) / totalValues.length) : 0;
    
    return {
      totalPercentage,
      sections
    };
  };
  
  // Helper to calculate completion percentage for a section
  const calculateSectionCompletion = (data: any, fields: string[]) => {
    if (!data) return 0;
    
    let filledFields = 0;
    
    fields.forEach(field => {
      const nestedFields = field.split('.');
      
      if (nestedFields.length > 1) {
        // Handle nested fields
        let nested = data;
        for (const nestedField of nestedFields) {
          if (nested && nested[nestedField] !== undefined) {
            nested = nested[nestedField];
          } else {
            nested = undefined;
            break;
          }
        }
        if (nested !== undefined && 
            (
              (typeof nested === 'string' && nested.trim() !== '') || 
              (Array.isArray(nested) && nested.length > 0) || 
              (typeof nested === 'number' && nested > 0) ||
              (typeof nested === 'boolean')
            )
          ) {
          filledFields++;
        }
      } else {
        // Handle simple fields
        if (data[field] !== undefined && 
            (
              (typeof data[field] === 'string' && data[field].trim() !== '') || 
              (Array.isArray(data[field]) && data[field].length > 0) || 
              (typeof data[field] === 'number' && data[field] > 0) ||
              (typeof data[field] === 'boolean')
            )
          ) {
          filledFields++;
        }
      }
    });
    
    return Math.round((filledFields / fields.length) * 100);
  };
  
  const completionData = getCompletionData();
  
  // Check current section from URL
  const currentSection = location.pathname.split('/').pop() || 'summary';
  
  // Redirects from root business-info to summary page
  useEffect(() => {
    if (location.pathname === '/business-info') {
      navigate('/business-info/summary');
    }
  }, [location.pathname, navigate]);
  
  // Show welcome notification when visiting for first time
  useEffect(() => {
    if (businessInfo && !lastSaveTime) {
      // Check if welcome message has been shown before
      const welcomeShown = localStorage.getItem('welcome_message_shown');
      if (!welcomeShown) {
        debouncedNotify('info', "مرحباً بك في إدارة بيانات النشاط التجاري", 
          NotificationIds.DATA_LOADED, 
          { description: "يمكنك تعديل معلومات النشاط والتنقل بين الأقسام المختلفة" }
        );
        localStorage.setItem('welcome_message_shown', 'true');
      }
    }
  }, [businessInfo, lastSaveTime, debouncedNotify]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <div className="h-8 w-64 bg-muted animate-pulse rounded-md"></div>
        <div className="space-y-4">
          <div className="h-20 bg-muted animate-pulse rounded-md"></div>
          <div className="h-[400px] bg-muted animate-pulse rounded-md"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <BusinessInfoHeader 
        onSave={handleSave} 
        onExport={handleExport}
        onImport={handleImport}
        completionPercentage={completionData.totalPercentage}
        lastSaveTime={lastSaveTime}
        isOnline={isOnline}
        hasPendingChanges={hasPendingChanges}
      />

      {/* تنبيه عدم الاتصال */}
      {!isOnline && (
        <Alert className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30">
          <WifiOff className="h-4 w-4 text-amber-500 mt-1" />
          <AlertTitle className="text-amber-700 dark:text-amber-300 text-sm font-semibold">أنت في وضع عدم الاتصال</AlertTitle>
          <AlertDescription className="text-amber-600 dark:text-amber-400 text-xs">
            <p className="mb-1">يتم حفظ التغييرات محلياً وستتم مزامنتها تلقائياً عند استعادة الاتصال.</p>
            {hasPendingChanges && (
              <Button 
                size="sm" 
                variant="outline"
                className="mt-2 bg-amber-100 dark:bg-amber-900 border-amber-300 dark:border-amber-700"
                onClick={handleSave}
              >
                <Save className="h-3 w-3 mr-1" />
                حفظ محلي
              </Button>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* نصائح للمستخدمين الجدد */}
      {completionData.totalPercentage < 30 && (
        <Alert className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
          <InfoIcon className="h-4 w-4 text-blue-500 mt-1" />
          <AlertTitle className="text-blue-700 dark:text-blue-300 text-sm font-semibold">نصائح لإدخال البيانات</AlertTitle>
          <AlertDescription className="text-blue-600 dark:text-blue-400 text-xs">
            <ul className="list-disc list-inside space-y-1 mt-1">
              <li>ابدأ بإدخال المعلومات الأساسية عن نشاطك التجاري</li>
              <li>انتقل بين الأقسام المختلفة باستخدام القائمة الجانبية</li>
              <li>لا تقلق بشأن إتمام جميع البيانات في جلسة واحدة، سيتم حفظ تقدمك تلقائياً</li>
              <li>استخدم أيقونات المساعدة <InfoIcon className="h-3 w-3 inline text-blue-500" /> للحصول على شرح لكل حقل</li>
            </ul>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* القائمة الجانبية للتنقل */}
        <Card className={`md:col-span-3 ${isMobile ? 'p-2' : 'p-4'} border-muted bg-card`}>
          <nav className="space-y-2">
            <NavItem 
              to="/business-info/summary" 
              label="الملخص العام" 
              completion={100} 
              isActive={currentSection === 'summary'} 
            />
            <NavItem 
              to="/business-info/basic-info" 
              label="المعلومات الأساسية" 
              completion={completionData.sections['basic-info'] || 0} 
              isActive={currentSection === 'basic-info'} 
            />
            <NavItem 
              to="/business-info/products-services" 
              label="المنتجات والخدمات" 
              completion={completionData.sections['products-services'] || 0} 
              isActive={currentSection === 'products-services'} 
            />
            <NavItem 
              to="/business-info/market-info" 
              label="بيانات السوق" 
              completion={completionData.sections['market-info'] || 0} 
              isActive={currentSection === 'market-info'} 
            />
            <NavItem 
              to="/business-info/financial-plan" 
              label="التخطيط المالي" 
              completion={completionData.sections['financial-plan'] || 0} 
              isActive={currentSection === 'financial-plan'} 
            />
            <NavItem 
              to="/business-info/marketing-strategy" 
              label="استراتيجية التسويق" 
              completion={completionData.sections['marketing-strategy'] || 0} 
              isActive={currentSection === 'marketing-strategy'} 
            />
          </nav>
          
          <div className="mt-6 p-3 bg-background rounded-md text-xs text-muted-foreground">
            <h4 className="font-medium mb-2">ترابط البيانات</h4>
            <p className="mb-2">البيانات التي تدخلها في كل قسم ترتبط وتؤثر على بقية الأقسام.</p>
            <NavLink to="/data-relationships" className="text-primary hover:underline block text-center mt-3">
              عرض مخطط العلاقات
            </NavLink>
          </div>
        </Card>
        
        {/* محتوى الصفحة الرئيسي */}
        <Card className={`md:col-span-9 ${isMobile ? 'p-2' : 'p-6'}`}>
          <div className="animate-content-fade">
            <Outlet context={{ updateBusinessInfo, completionData, businessInfo, scheduleAutoSave }} />
          </div>
        </Card>
      </div>
    </div>
  );
}

// مكون لعنصر قائمة التنقل
function NavItem({ to, label, completion, isActive }: { 
  to: string; 
  label: string; 
  completion: number;
  isActive: boolean;
}) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => cn(
        "flex items-center justify-between p-2 rounded-md transition-colors",
        isActive 
          ? "bg-primary/10 text-primary" 
          : "hover:bg-muted-foreground/10"
      )}
    >
      <span>{label}</span>
      <div className="flex items-center gap-2">
        <div className="w-12 bg-muted rounded-full h-1.5 overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full",
              completion >= 100 
                ? "bg-green-500"
                : completion >= 60
                  ? "bg-blue-500"
                  : completion >= 30
                    ? "bg-amber-500"
                    : "bg-red-500"
            )}
            style={{ width: `${completion}%` }}
          ></div>
        </div>
        <span className="text-xs text-muted-foreground">
          {completion}%
        </span>
      </div>
    </NavLink>
  );
}
