
import React from "react";
import { motion } from "framer-motion";
import { LazyChart } from "@/components/charts/LazyChart";
import { ChartSkeleton } from "./ChartSkeleton";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { Loader2 } from "lucide-react";

interface BreakEvenViewModeProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  breakEvenChartData: any[];
  isUsingStoredData: boolean;
  businessInfo: BusinessInformation | null;
  handleRefresh: () => void;
}

export function BreakEvenViewMode({
  businessParams,
  results,
  breakEvenChartData,
  isUsingStoredData,
  businessInfo,
  handleRefresh
}: BreakEvenViewModeProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  // معالجة حالة الخطأ في البيانات
  if (!businessParams || !results) {
    return (
      <div className="flex flex-col items-center justify-center h-60">
        <Loader2 className="h-8 w-8 animate-spin mb-2 text-primary" />
        <p className="text-muted-foreground">جاري تحميل البيانات...</p>
      </div>
    );
  }

  return (
    <motion.div 
      key="view-mode"
      className="grid grid-cols-1 gap-4 sm:gap-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* مخطط نقطة التعادل الرئيسي - يحتل عرض الشاشة كاملاً */}
      <motion.div variants={item}>
        <LazyChart
          componentPath="BreakEvenChart"
          props={{
            data: breakEvenChartData,
            breakEvenPoint: results.breakEvenUnits,
            results: results,
            isUsingStoredData: isUsingStoredData
          }}
          height="400px"
          fallback={<ChartSkeleton height="400px" title="تحليل نقطة التعادل" />}
          className="glass-card hover:shadow-brand transition-all duration-300"
        />
      </motion.div>
      
      {/* تحليل الربح المستهدف - يحتل عرض الشاشة كاملاً */}
      <motion.div variants={item}>
        <LazyChart
          componentPath="target-profit/TargetProfitAnalysis"
          props={{
            businessParams: businessParams,
            results: results,
            updateBusinessParams: null,
            readOnly: true,
            isUsingStoredData: isUsingStoredData
          }}
          height="auto"
          fallback={<ChartSkeleton height="300px" title="تحليل الربح المستهدف" />}
          className="glass-card hover:shadow-brand transition-all duration-300"
        />
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* التوصيات - يأخذ 2/3 من العرض في الشاشات المتوسطة والكبيرة */}
        <motion.div variants={item} className="md:col-span-2">
          <LazyChart
            componentPath="RecommendationsCard"
            props={{
              businessParams: businessParams,
              results: results,
              businessInfo: businessInfo,
              isUsingStoredData: isUsingStoredData
            }}
            height="250px"
            fallback={<ChartSkeleton height="250px" title="التوصيات" />}
            className="glass-card hover:shadow-brand transition-all duration-300"
          />
        </motion.div>
        
        {/* مخطط الربحية - يأخذ 1/3 من العرض في الشاشات المتوسطة والكبيرة */}
        <motion.div variants={item}>
          <LazyChart
            componentPath="ProfitabilityChart"
            props={{
              revenue: results.totalMonthlySales,
              costs: results.totalMonthlyCost,
              profit: results.monthlyProfit,
              isUsingStoredData: isUsingStoredData
            }}
            height="250px"
            fallback={<ChartSkeleton height="250px" title="الربحية" />}
            className="glass-card hover:shadow-brand transition-all duration-300"
          />
        </motion.div>
      </div>
      
      {/* مخطط توزيع التكاليف - يحتل عرض الشاشة كاملاً */}
      <motion.div variants={item}>
        <LazyChart
          componentPath="CostBreakdownChart"
          props={{
            data: [
              { name: "تكاليف ثابتة", value: businessParams.monthlyFixedCost, color: "#3b82f6" },
              { name: "تكاليف متغيرة", value: results.monthlyVariableCost, color: "#10b981" },
              { name: "تكاليف التسويق", value: results.totalMarketingCost, color: "#8b5cf6" }
            ],
            isUsingStoredData: isUsingStoredData
          }}
          height="300px"
          fallback={<ChartSkeleton height="300px" title="تحليل التكاليف" />}
          className="glass-card hover:shadow-brand transition-all duration-300"
        />
      </motion.div>
      
      {/* مخططات اتجاهات التكاليف - يحتل عرض الشاشة كاملاً */}
      <motion.div variants={item}>
        <LazyChart
          componentPath="CostTrendsChart"
          props={{
            businessParams: businessParams,
            results: results,
            businessInfo: businessInfo,
            isUsingStoredData: isUsingStoredData
          }}
          height="300px"
          fallback={<ChartSkeleton height="300px" title="اتجاهات التكاليف" />}
          className="glass-card hover:shadow-brand transition-all duration-300"
        />
      </motion.div>
    </motion.div>
  );
}
