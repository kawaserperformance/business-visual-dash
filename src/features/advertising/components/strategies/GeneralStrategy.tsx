
import React from "react";
import { AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { CheckCircle } from "lucide-react";

interface GeneralStrategyProps {
  generalStrategy: string[];
}

export const GeneralStrategy: React.FC<GeneralStrategyProps> = ({ generalStrategy }) => {
  return (
    <AccordionItem value="general">
      <AccordionTrigger className="text-lg">
        الاستراتيجية العامة وأفضل الممارسات
      </AccordionTrigger>
      <AccordionContent>
        <div className="space-y-2">
          {generalStrategy.map((strategy, index) => (
            <div key={index} className="flex items-start space-x-2 rtl:space-x-reverse">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p>{strategy}</p>
            </div>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
