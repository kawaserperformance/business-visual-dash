
import React from "react";
import { AlertCircle, CheckCircle, Target, TrendingUp } from "lucide-react";

interface InsightSectionProps {
  title: string;
  insights: string[];
  variant: "warning" | "strategy" | "tip";
}

export const InsightSection: React.FC<InsightSectionProps> = ({
  title,
  insights,
  variant
}) => {
  if (insights.length === 0) return null;
  
  const getIconForInsight = (insight: string) => {
    if (variant === "warning" || insight.includes("منخفض") || insight.includes("خطر")) {
      return <AlertCircle className="ml-2 text-amber-500" size={20} />;
    } else if (insight.includes("جيد") || insight.includes("مقبول")) {
      return <CheckCircle className="ml-2 text-blue-500" size={20} />;
    } else if (variant === "strategy" || insight.includes("استراتيج") || insight.includes("توزيع")) {
      return <Target className="ml-2 text-purple-500" size={20} />;
    } else {
      return <TrendingUp className="ml-2 text-primary" size={20} />;
    }
  };

  // Determine background and border colors based on variant
  const sectionStyles = {
    warning: {
      headerBorder: "border-amber-200",
      itemBg: "bg-amber-50",
      itemBorder: "border-amber-100"
    },
    strategy: {
      headerBorder: "border-blue-200",
      itemBg: "bg-blue-50",
      itemBorder: "border-blue-100"
    },
    tip: {
      headerBorder: "border-purple-200",
      itemBg: "bg-purple-50",
      itemBorder: "border-purple-100"
    }
  };

  const styles = sectionStyles[variant];

  return (
    <div className="space-y-2">
      <h3 className={`font-medium text-lg border-b pb-1 ${styles.headerBorder}`}>{title}</h3>
      <ul className="space-y-2">
        {insights.map((insight, index) => (
          <li 
            key={`${variant}-${index}`} 
            className={`flex items-start rounded-lg ${styles.itemBg} p-3 border ${styles.itemBorder}`}
          >
            {getIconForInsight(insight)}
            <span>{insight}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
