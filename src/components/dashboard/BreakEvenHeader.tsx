
import React from "react";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/utils/calculationUtils";
import { Button } from "@/components/ui/button";
import { Download, FileEdit, LineChartIcon, PercentIcon, TrendingUpIcon, XIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessInformation } from "@/types/business-info";
import { motion } from "framer-motion";

interface BreakEvenHeaderProps {
  onExportPDF: () => void;
  isUsingStoredData: boolean;
  businessInfo: BusinessInformation | null;
}

export function BreakEvenHeader({ onExportPDF, isUsingStoredData, businessInfo }: BreakEvenHeaderProps) {
  const { calculationResults: results } = useBusinessContext();

  // تعيين العنوان الرئيسي بناءً على بيانات النشاط التجاري
  const businessName = businessInfo?.basicInfo.businessName || "النشاط التجاري";

  return (
    <div className="space-y-4">
      <motion.div 
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-custom-navy">
            تحليل نقطة التعادل
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            {isUsingStoredData ? 
              `${businessName} - تحليل نقطة التعادل وتوقعات الربحية` : 
              "قم بإدخال بيانات النشاط التجاري لعرض تحليل أكثر دقة"
            }
          </p>
        </div>
        
        <div className="flex gap-2">
          {!isUsingStoredData && (
            <Link to="/business-info">
              <Button className="bg-gradient-brand hover:bg-primary/90 hover:shadow-brand transition-all duration-300">
                <FileEdit className="ml-2 h-4 w-4" />
                استكمال بيانات النشاط
              </Button>
            </Link>
          )}
          
          <Button 
            variant="outline" 
            onClick={onExportPDF}
            className="hover:bg-muted/20 hover:border-primary/30 transition-all duration-300"
          >
            <Download className="ml-2 h-4 w-4" />
            تصدير PDF
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-4 flex flex-row items-center gap-4 hover:shadow-brand transition-all duration-300 hover:-translate-y-1">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <LineChartIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">نقطة التعادل</p>
              <p className="text-xl font-bold text-custom-navy">{formatCurrency(results.breakEvenRevenue)}</p>
              <p className="text-xs text-muted-foreground">{Math.round(results.breakEvenUnits)} وحدة</p>
            </div>
          </Card>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-4 flex flex-row items-center gap-4 hover:shadow-brand transition-all duration-300 hover:-translate-y-1">
            <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <TrendingUpIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
              <p className="text-xl font-bold text-custom-navy">{results.roi.toFixed(1)}%</p>
              <p className="text-xs text-muted-foreground">
                {results.paybackPeriodMonths < 36 
                  ? `استرداد الاستثمار خلال ${Math.ceil(results.paybackPeriodMonths)} شهر`
                  : "فترة استرداد طويلة"}
              </p>
            </div>
          </Card>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="p-4 flex flex-row items-center gap-4 hover:shadow-brand transition-all duration-300 hover:-translate-y-1">
            <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
              <PercentIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">هامش الأمان</p>
              <p className="text-xl font-bold text-custom-navy">{(results.marginOfSafetyPercentage || 0).toFixed(1)}%</p>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(results.marginOfSafetyRevenue || 0)} ريال
              </p>
            </div>
          </Card>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="p-4 flex flex-row items-center gap-4 hover:shadow-brand transition-all duration-300 hover:-translate-y-1">
            <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <XIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">الربح الشهري</p>
              <p className="text-xl font-bold text-custom-navy">{formatCurrency(results.monthlyProfit)}</p>
              <p className="text-xs text-muted-foreground">
                {results.monthlyProfit > 0 ? "ربح" : "خسارة"}
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
      
      {isUsingStoredData && (
        <motion.div 
          className="rounded-lg bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 p-3 text-green-800 dark:text-green-300 text-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          يتم عرض التحليل بناءً على بيانات النشاط التجاري المحفوظة: {businessName}
        </motion.div>
      )}
    </div>
  );
}
