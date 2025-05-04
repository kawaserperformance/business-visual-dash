
import React from "react";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { CardHeader, CardTitle } from "@/components/ui/card";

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
  return (
    <CardHeader className="pb-3 border-b">
      <div className="flex items-center justify-between">
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 text-sm text-muted-foreground cursor-help bg-muted/30 px-2 py-1 rounded-full">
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
      <Progress className="mt-2 progress-enhanced" value={completionPercentage} />
    </CardHeader>
  );
};
