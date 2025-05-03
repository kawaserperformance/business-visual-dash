
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessInformation } from "@/types/business-info";
import { Separator } from "@/components/ui/separator";
import { Layers, ArrowRightCircle } from "lucide-react";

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
    <Card>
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
                  <div 
                    key={`${section}-${relatedSection}`}
                    className="text-xs bg-muted rounded px-2 py-1 flex items-center"
                  >
                    <ArrowRightCircle className="h-3 w-3 ml-1" />
                    {sectionNames[relatedSection]}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
