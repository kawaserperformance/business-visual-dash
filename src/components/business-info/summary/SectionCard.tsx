
import React from "react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionCardProps {
  section: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode | null;
  relationships?: { [key: string]: any };
  className?: string;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  section,
  title,
  icon,
  content,
  relationships,
  className
}) => {
  // Check if this section has any relationships with other sections
  const hasRelationships = relationships && relationships[section] && relationships[section].length > 0;
  
  // Section route mapping
  const sectionRoutes: { [key: string]: string } = {
    basicInfo: "/business-info/basic-info",
    productsServices: "/business-info/products-services",
    marketInfo: "/business-info/market-info",
    marketingStrategy: "/business-info/marketing-strategy",
    financialPlan: "/business-info/financial-plan"
  };
  
  // Route for this section
  const route = sectionRoutes[section] || "/business-info";

  return (
    <Card 
      className={cn(
        "relative overflow-hidden transition-all duration-300 hover:shadow-brand", 
        "border border-border/50 hover:border-primary/30",
        "bg-white dark:bg-card",
        className
      )}
    >
      <Link to={route} className="block p-4">
        {/* Section title with icon */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-custom-navy dark:text-white">{title}</h3>
          <ArrowRight className="h-5 w-5 text-primary transform transition-transform group-hover:translate-x-1 rtl:rotate-180" />
        </div>
        
        {/* Content */}
        <div className="flex items-center gap-4">
          {icon}
        </div>
        
        {content && (
          <div className="mt-4">
            {content}
          </div>
        )}
        
        {/* Relationship indicator */}
        {hasRelationships && (
          <div className="mt-4 pt-3 border-t border-border/30 text-xs text-muted-foreground">
            <span>يرتبط مع: </span>
            {relationships[section].map((rel: string, idx: number) => (
              <span key={rel} className="inline-flex items-center">
                <span className="text-primary font-medium">
                  {rel === "basicInfo" && "المعلومات الأساسية"}
                  {rel === "productsServices" && "المنتجات والخدمات"}
                  {rel === "marketInfo" && "بيانات السوق"}
                  {rel === "marketingStrategy" && "استراتيجية التسويق"}
                  {rel === "financialPlan" && "الخطة المالية"}
                </span>
                {idx < relationships[section].length - 1 && <span className="mx-1">،</span>}
              </span>
            ))}
          </div>
        )}
        
        {/* Decorative element */}
        <div 
          className="absolute bottom-0 left-0 h-1 bg-primary transition-all duration-300 w-0 group-hover:w-full rounded-b-sm" 
          style={{ width: "30%" }}
        />
      </Link>
    </Card>
  );
};
