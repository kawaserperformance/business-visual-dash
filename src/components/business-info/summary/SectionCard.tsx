
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessInformation } from "@/types/business-info";
import { Separator } from "@/components/ui/separator";
import { Layers, ArrowRightCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SectionCardProps {
  section: keyof BusinessInformation;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  relationships: Record<string, string[]>;
}

export const SectionCard: React.FC<SectionCardProps> = ({ 
  section, 
  title, 
  icon, 
  content, 
  relationships 
}) => {
  const relatedSections = relationships[section] || [];
  
  // Map section keys to readable names
  const sectionNames: Record<string, string> = {
    'basicInfo': 'المعلومات الأساسية',
    'productsServices': 'المنتجات والخدمات',
    'marketInfo': 'معلومات السوق',
    'financialPlan': 'الخطة المالية',
    'marketingStrategy': 'استراتيجية التسويق'
  };
  
  return (
    <Card className="hover:shadow-md transition-shadow duration-300 hover:border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {content}
        
        {relatedSections.length > 0 && (
          <>
            <Separator className="my-2" />
            <div className="mt-3">
              <p className="text-xs text-muted-foreground mb-2 flex items-center">
                <Layers className="inline mr-1 h-3 w-3" />
                العلاقات والتأثيرات:
              </p>
              <div className="flex flex-wrap gap-1">
                {relatedSections.map(relatedSection => (
                  <Badge 
                    key={`${section}-${relatedSection}`}
                    variant="outline"
                    className="text-xs py-0 hover:bg-primary/10 transition-colors cursor-default flex items-center"
                  >
                    <ArrowRightCircle className="h-3 w-3 ml-1" />
                    {sectionNames[relatedSection]}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
