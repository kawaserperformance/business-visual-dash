
import React, { useMemo, memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { BusinessInformation } from "@/types/business-info";

// Map Arabic names for the sections
const sectionNames: Record<string, string> = {
  'basicInfo': 'المعلومات الأساسية',
  'productsServices': 'المنتجات والخدمات',
  'marketInfo': 'معلومات السوق',
  'financialPlan': 'الخطة المالية',
  'marketingStrategy': 'استراتيجية التسويق'
};

interface DataRelationshipViewProps {
  businessInfo: BusinessInformation | null;
  relationships: Record<string, string[]>;
}

export const DataRelationshipView = memo(function DataRelationshipView({ 
  businessInfo, 
  relationships 
}: DataRelationshipViewProps) {
  if (!businessInfo) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">العلاقات بين البيانات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground text-center p-4">
            لم يتم تحميل بيانات المشروع بعد
          </div>
        </CardContent>
      </Card>
    );
  }
  
  // Count how many fields are filled in each section - مذكرة لتحسين الأداء
  const getCompletionRate = useMemo(() => {
    return (section: keyof typeof businessInfo): number => {
      if (!businessInfo || !businessInfo[section]) return 0;
      
      const sectionData = businessInfo[section] as Record<string, any>;
      const totalFields = Object.keys(sectionData).length;
      if (totalFields === 0) return 0;
      
      let filledFields = 0;
      
      Object.entries(sectionData).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          if (value.length > 0) filledFields++;
        } else if (typeof value === 'object' && value !== null) {
          if (Object.keys(value).length > 0) filledFields++;
        } else if (value !== null && value !== undefined && value !== '' && value !== 0) {
          filledFields++;
        }
      });
      
      return Math.round((filledFields / totalFields) * 100);
    };
  }, [businessInfo]);

  // استخدام useMemo لتحسين الأداء وتجنب إعادة الحساب غير الضرورية
  const relationshipItems = useMemo(() => {
    return Object.entries(relationships || {}).map(([section, relatedSections]) => (
      <div key={section} className="border rounded-md p-3">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-medium">{sectionNames[section]}</h3>
          <Badge variant="outline" className="ml-2">
            {getCompletionRate(section as keyof typeof businessInfo)}% مكتمل
          </Badge>
        </div>
        
        {Array.isArray(relatedSections) && relatedSections.length > 0 && (
          <div className="space-y-2 mt-3">
            <p className="text-sm text-muted-foreground">تؤثر في:</p>
            <div className="flex flex-wrap gap-2">
              {relatedSections.map((relatedSection: string) => (
                <div key={`${section}-${relatedSection}`} className="flex items-center bg-muted/50 rounded-md px-2 py-1 text-sm">
                  <span>{sectionNames[relatedSection]}</span>
                  <ArrowRight className="h-3 w-3 mx-1" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    ));
  }, [relationships, businessInfo, getCompletionRate]);
  
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-base">العلاقات بين بيانات المشروع</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-4">
          {relationshipItems}
        </div>
      </CardContent>
    </Card>
  );
});

// Enhanced DataRelationshipView with context integration - تم تخزين البيانات مؤقتًا باستخدام useMemo
export const DataRelationshipViewWithContext = memo(function DataRelationshipViewWithContext() {
  const { businessInfo, getDataRelationships } = useBusinessContext();
  const relationships = useMemo(() => getDataRelationships(), [getDataRelationships]);
  
  return <DataRelationshipView businessInfo={businessInfo} relationships={relationships} />;
});
