
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface InfoTooltipProps {
  content: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  examples?: string[];
  icon?: "help" | "info";
  maxWidth?: string;
}

export function InfoTooltipEnhanced({ 
  content, 
  children, 
  className,
  examples,
  icon = "help",
  maxWidth = "xs"
}: InfoTooltipProps) {
  // تحديد نوع الأيقونة المستخدمة
  const IconComponent = icon === "help" ? HelpCircle : Info;
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className={`inline-flex items-center cursor-help ${className || ""}`}>
            {children || <IconComponent className={`h-4 w-4 ${icon === "info" ? "text-blue-500" : "text-muted-foreground"}`} />}
          </span>
        </TooltipTrigger>
        <TooltipContent 
          className={`max-w-${maxWidth} p-3 space-y-2 text-sm`}
          side="right"
        >
          <div>{content}</div>
          
          {examples && examples.length > 0 && (
            <div className="pt-1 border-t border-border">
              <p className="font-semibold text-xs mb-1">أمثلة:</p>
              <ul className="text-xs space-y-1">
                {examples.map((example, index) => (
                  <li key={index} className="text-muted-foreground">• {example}</li>
                ))}
              </ul>
            </div>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
