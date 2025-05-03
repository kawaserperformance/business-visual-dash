
import React from "react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { Edit, Trash2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface BusinessRule {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: "high" | "medium" | "low";
  affects: string[];
  status: "active" | "inactive" | "draft";
}

export function BusinessRulesList() {
  const { businessInfo, updateBusinessInfo } = useBusinessContext();
  
  // Extract business rules from context or provide empty array if not exists
  const businessRules: BusinessRule[] = businessInfo?.businessRules?.rules || [];
  
  const handleDeleteRule = (id: string) => {
    const updatedRules = businessRules.filter(rule => rule.id !== id);
    
    updateBusinessInfo("businessRules", {
      rules: updatedRules
    });
    
    toast.success("تم حذف القاعدة بنجاح");
  };
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      case "medium": return "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400";
      case "low": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "inactive": return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
      case "draft": return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };
  
  if (businessRules.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">لا توجد قواعد أعمال محددة بعد</p>
        <p className="text-sm text-muted-foreground mt-1">يمكنك إضافة قواعد جديدة من خلال تبويب "إضافة قاعدة جديدة"</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {businessRules.map(rule => (
        <Card key={rule.id} className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex justify-between items-start p-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-lg">{rule.title}</h3>
                  <Badge className={getStatusColor(rule.status)}>
                    {rule.status === "active" ? "نشط" : rule.status === "inactive" ? "غير نشط" : "مسودة"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{rule.description}</p>
                <div className="flex items-center gap-2 text-xs">
                  <Badge variant="outline">{rule.category}</Badge>
                  <Badge className={getPriorityColor(rule.priority)}>
                    {rule.priority === "high" ? "أولوية عالية" : 
                     rule.priority === "medium" ? "أولوية متوسطة" : "أولوية منخفضة"}
                  </Badge>
                </div>
                
                {rule.affects && rule.affects.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs text-muted-foreground">يؤثر على:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {rule.affects.map((section, idx) => (
                        <div key={idx} className="flex items-center text-xs bg-muted/50 rounded px-2 py-1">
                          <span>{mapSectionToArabic(section)}</span>
                          <ArrowRight className="h-3 w-3 mx-1" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex space-x-2 rtl:space-x-reverse">
                <InfoTooltip content="تعديل القاعدة">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toast.info("سيتم إضافة خاصية التعديل قريباً")}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </InfoTooltip>
                <InfoTooltip content="حذف القاعدة">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteRule(rule.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </InfoTooltip>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Helper function to map section names to Arabic
function mapSectionToArabic(section: string): string {
  const sectionNames: Record<string, string> = {
    'basicInfo': 'المعلومات الأساسية',
    'productsServices': 'المنتجات والخدمات',
    'marketInfo': 'معلومات السوق',
    'financialPlan': 'الخطة المالية',
    'marketingStrategy': 'استراتيجية التسويق',
    'inventory': 'المخزون',
    'sales': 'المبيعات',
    'operations': 'العمليات',
    'businessRules': 'قواعد الأعمال'
  };
  
  return sectionNames[section] || section;
}
