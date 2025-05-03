
import React, { useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CostsHeader } from "@/components/dashboard/CostsHeader";
import { CostsReportView } from "@/components/dashboard/CostsReportView";
import { useCostsData } from "@/hooks/useCostsData";
import { Button } from "@/components/ui/button";
import { InfoIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";

export default function Costs() {
  const {
    businessInfo,
    businessParams,
    calculationResults: results,
    syncBusinessInfoWithParams
  } = useBusinessContext();
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديث businessParams
  const syncedBusinessParams = useMemo(() => {
    if (businessInfo) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [businessInfo, businessParams, syncBusinessInfoWithParams]);

  // استخدام الـ hook لحساب بيانات التكاليف بناء على المعلومات المُستخرجة من بيانات النشاط التجاري
  const {
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios
  } = useCostsData(syncedBusinessParams, results);

  // تحديد ما إذا كنا نستخدم بيانات مخزنة أم لا
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
           businessInfo.financialPlan.monthlyFixedCost > 0 && 
           businessInfo.productsServices.averageUnitCost > 0;
  }, [businessInfo]);

  return (
    <div dir="rtl" className="space-y-6 pb-10">
      <CostsHeader 
        isUsingStoredData={isUsingStoredData}
        businessInfo={businessInfo}
      />
      
      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
        <div className="flex gap-3 items-start">
          <InfoIcon className="text-blue-500 shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-blue-800 dark:text-blue-300">صفحة تقارير التكاليف</h3>
            <p className="text-blue-700 dark:text-blue-400 text-sm">
              هذه الصفحة تعرض تقارير وتحليلات التكاليف المستندة إلى بيانات النشاط التجاري. لتعديل البيانات، يرجى الانتقال إلى{" "}
              <Link to="/business-info" className="font-semibold underline underline-offset-2">
                صفحة بيانات النشاط
              </Link>.
            </p>
          </div>
        </div>
      </div>
      
      <CostsReportView 
        businessParams={syncedBusinessParams}
        costBreakdownData={costBreakdownData}
        marketingCostData={marketingCostData}
        sensitivityScenarios={sensitivityScenarios}
        results={results}
        isUsingStoredData={isUsingStoredData}
      />
    </div>
  );
}
