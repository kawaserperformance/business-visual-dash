
import React from "react";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FormHeaderProps {
  title: string;
  completionPercentage: number;
  tooltipText?: string;
}

export const FormHeader = ({ 
  title, 
  completionPercentage,
  tooltipText = "نسبة اكتمال المعلومات الأساسية"
}: FormHeaderProps) => {
  // تحديد لون شريط التقدم بناءً على النسبة المئوية
  const getProgressColor = (percentage: number) => {
    if (percentage <= 30) return "bg-gradient-to-r from-red-500 to-red-400";
    if (percentage <= 70) return "bg-gradient-to-r from-yellow-500 to-amber-400";
    return "bg-gradient-to-r from-custom-green to-green-400";
  };
  
  return (
    <CardHeader className="pb-3 border-b bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
      <div className="flex items-center justify-between">
        <CardTitle className="text-xl font-bold text-custom-navy">{title}</CardTitle>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 text-sm bg-primary/10 text-primary px-3 py-1 rounded-full cursor-help transition-all hover:bg-primary/20">
                <Info className="h-4 w-4" />
                <span>اكتمال البيانات: {completionPercentage}%</span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltipText}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div className="mt-2 h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-500",
            getProgressColor(completionPercentage)
          )}
          style={{ width: `${completionPercentage}%` }}
        />
      </div>
    </CardHeader>
  );
};
