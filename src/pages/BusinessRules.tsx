
import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessRulesList } from "@/components/business-rules/BusinessRulesList";
import { BusinessRulesForm } from "@/components/business-rules/BusinessRulesForm";
import { Users, BookOpen } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

const BusinessRules = () => {
  const [activeTab, setActiveTab] = useState("view");
  const { businessInfo, isLoading } = useBusinessContext();
  
  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-pulse text-muted-foreground">جاري تحميل البيانات...</div>
        </div>
      </DashboardLayout>
    );
  }
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                قواعد الأعمال
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-lg font-medium flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  إدارة قواعد العمل للمشروع
                </h3>
                <p className="text-muted-foreground mt-1">
                  تساعدك قواعد الأعمال على تنظيم وإدارة سير العمل في المشروع وتحديد الإجراءات والسياسات التي تضمن نجاح المشروع.
                </p>
              </div>
              
              <Separator />
              
              <Tabs 
                defaultValue="view" 
                value={activeTab} 
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="grid grid-cols-2 w-full max-w-md mb-4">
                  <TabsTrigger value="view">عرض القواعد</TabsTrigger>
                  <TabsTrigger value="add">إضافة قاعدة جديدة</TabsTrigger>
                </TabsList>
                
                <TabsContent value="view" className="space-y-4">
                  <BusinessRulesList />
                </TabsContent>
                
                <TabsContent value="add" className="space-y-4">
                  <BusinessRulesForm onSuccess={() => setActiveTab("view")} />
                </TabsContent>
              </Tabs>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BusinessRules;
