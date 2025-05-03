
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CostsHeader } from "@/components/dashboard/CostsHeader";
import { CostsReportView } from "@/components/dashboard/CostsReportView";
import { useCostsData } from "@/hooks/useCostsData";
import { Button } from "@/components/ui/button";
import { InfoIcon } from "lucide-react";
import { Link } from "react-router-dom";

export default function Costs() {
  const {
    businessParams,
    results,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios
  } = useCostsData();

  return (
    <div dir="rtl" className="space-y-6 pb-10">
      <CostsHeader />
      
      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
        <div className="flex gap-3 items-start">
          <InfoIcon className="text-blue-500 shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-blue-800 dark:text-blue-300">صفحة تقارير فقط</h3>
            <p className="text-blue-700 dark:text-blue-400 text-sm">
              هذه الصفحة تعرض تقارير وتحليلات التكاليف فقط. لتعديل البيانات، يرجى الانتقال إلى{" "}
              <Link to="/business-info" className="font-semibold underline underline-offset-2">
                صفحة بيانات النشاط
              </Link>.
            </p>
          </div>
        </div>
      </div>
      
      <CostsReportView 
        businessParams={businessParams}
        costBreakdownData={costBreakdownData}
        marketingCostData={marketingCostData}
        sensitivityScenarios={sensitivityScenarios}
        results={results}
      />
    </div>
  );
}
