
import React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { WifiOff, InfoIcon, Save } from "lucide-react";

interface BusinessAlertsProps {
  isOnline: boolean;
  hasPendingChanges: boolean;
  completionPercentage: number;
  handleSave: () => void;
}

export function BusinessAlerts({ isOnline, hasPendingChanges, completionPercentage, handleSave }: BusinessAlertsProps) {
  return (
    <>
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
              <li>انتقل بين الأقسام المختلفة باستخدام القائمة الجانبية</li>
              <li>لا تقلق بشأن إتمام جميع البيانات في جلسة واحدة، سيتم حفظ تقدمك تلقائياً</li>
              <li>استخدم أيقونات المساعدة <InfoIcon className="h-3 w-3 inline text-blue-500" /> للحصول على شرح لكل حقل</li>
            </ul>
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
