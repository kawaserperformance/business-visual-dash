
import React, { useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useBusinessInfoPage } from "@/hooks/useBusinessInfoPage";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { BusinessInfoTabs } from "@/components/business-info/BusinessInfoTabs";
import { LoadingState } from "@/components/business-info/LoadingState";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { notification, NotificationIds } from "@/utils/notification";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon, WifiOff, Save } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";

const BusinessInfo = () => {
  const isMobile = useMediaQuery("(max-width: 640px)");
  
  const {
    activeTab,
    setActiveTab,
    businessInfo,
    isLoading,
    handleSave,
    handleExport,
    handleImport,
    updateBusinessInfo,
    lastSaveTime,
    completionPercentage,
    dataRelationships,
    isOnline
  } = useBusinessInfoPage();
  
  const { syncParamsWithBusinessInfo, hasPendingChanges } = useBusinessContext();
  
  // استخدام useCallback لمنع إنشاء نسخ جديدة من الدالة مع كل عملية عرض
  const syncBusinessData = useCallback(() => {
    if (businessInfo) {
      syncParamsWithBusinessInfo(businessInfo);
    }
  }, [businessInfo, syncParamsWithBusinessInfo]);
  
  // تنفيذ المزامنة فقط عند تغير بيانات النشاط التجاري
  useEffect(() => {
    if (businessInfo) {
      syncBusinessData();
    }
  }, [businessInfo, syncBusinessData]);

  // عرض رسالة ترحيب للمستخدم عند فتح الصفحة لأول مرة
  useEffect(() => {
    if (businessInfo && !lastSaveTime) {
      // التحقق من عدم عرض الرسالة سابقاً
      const welcomeShown = localStorage.getItem('welcome_message_shown');
      if (!welcomeShown) {
        notification.notify('info', "مرحباً بك في صفحة إدارة بيانات النشاط التجاري", {
          id: NotificationIds.DATA_LOADED,
          description: "يمكنك تعديل معلومات النشاط والتنقل بين الأقسام المختلفة",
          duration: 5000,
        });
        localStorage.setItem('welcome_message_shown', 'true');
      }
    }
  }, [businessInfo, lastSaveTime]);

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <BusinessInfoHeader 
        onSave={handleSave} 
        onExport={handleExport}
        onImport={handleImport}
        completionPercentage={completionPercentage}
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
      {completionPercentage < 30 && (
        <Alert className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
          <InfoIcon className="h-4 w-4 text-blue-500 mt-1" />
          <AlertTitle className="text-blue-700 dark:text-blue-300 text-sm font-semibold">نصائح لإدخال البيانات</AlertTitle>
          <AlertDescription className="text-blue-600 dark:text-blue-400 text-xs">
            <ul className="list-disc list-inside space-y-1 mt-1">
              <li>ابدأ بإدخال المعلومات الأساسية عن نشاطك التجاري</li>
              <li>استمر بالانتقال من قسم إلى آخر باستخدام أزرار "التالي" في أسفل النموذج</li>
              <li>لا تقلق بشأن إتمام جميع البيانات في جلسة واحدة، سيتم حفظ تقدمك تلقائياً</li>
              <li>استخدم أيقونات المساعدة <InfoIcon className="h-3 w-3 inline text-blue-500" /> للحصول على شرح لكل حقل</li>
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* عرض معلومات عن الترابط بين البيانات للمستخدمين المتقدمين */}
      {completionPercentage >= 50 && activeTab === "summary" && (
        <Alert className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
          <InfoIcon className="h-4 w-4 text-green-500 mt-1" />
          <AlertTitle className="text-green-700 dark:text-green-300 text-sm font-semibold">تأثير البيانات المترابطة</AlertTitle>
          <AlertDescription className="text-green-600 dark:text-green-400 text-xs">
            <p className="mb-1">تذكر أن المعلومات التي تدخلها في قسم ما تؤثر على الأقسام الأخرى:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>بيانات المنتجات تؤثر على التحليلات المالية ونقطة التعادل</li>
              <li>استراتيجية التسويق تؤثر على تقديرات المبيعات والإيرادات</li>
              <li>التخطيط المالي يتأثر بجميع البيانات الأخرى ويساعد في اتخاذ القرارات</li>
            </ul>
          </AlertDescription>
        </Alert>
      )}

      <Card className={`border-transparent shadow-md hover:shadow-lg transition-shadow duration-300 
        ${isMobile ? 'p-2' : 'p-6'}`}>
        <CardContent className={isMobile ? 'p-0' : 'p-0'}>
          {businessInfo && (
            <BusinessInfoTabs 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              businessInfo={businessInfo}
              updateBusinessInfo={updateBusinessInfo}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BusinessInfo;
