
import React from "react";
import { QuickAccessCard } from "./QuickAccessCard";
import { ChartPie, Calculator, BarChart } from "lucide-react";

export function QuickAccessTools() {
  const tools = [
    {
      icon: ChartPie,
      title: "تحليل التكاليف",
      description: "تحليل شامل للتكاليف وتتبع مصادر الإنفاق لتحسين الكفاءة المالية",
      link: "/costs"
    },
    {
      icon: Calculator,
      title: "تخطيط الميزانية",
      description: "تخطيط وتوزيع الميزانية الإعلانية على المنصات المختلفة بكفاءة",
      link: "/ad-budget-allocation"
    },
    {
      icon: BarChart,
      title: "تحليل التسويق",
      description: "تحليل أداء حملاتك التسويقية وقياس معدلات التحويل والعائد",
      link: "/marketing"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tools.map((tool) => (
        <QuickAccessCard
          key={tool.title}
          icon={tool.icon}
          title={tool.title}
          description={tool.description}
          link={tool.link}
        />
      ))}
    </div>
  );
}
