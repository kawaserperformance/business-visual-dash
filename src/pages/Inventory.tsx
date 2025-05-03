
import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Package2, Clipboard, Plus } from "lucide-react";
import { InventoryList } from "@/components/inventory/InventoryList";
import { InventoryForm } from "@/components/inventory/InventoryForm";

const Inventory = () => {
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
                <Package2 className="h-5 w-5" />
                إدارة المخزون
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-lg font-medium flex items-center">
                  <Clipboard className="mr-2 h-5 w-5" />
                  متابعة وإدارة مخزون المنتجات
                </h3>
                <p className="text-muted-foreground mt-1">
                  تساعدك أداة إدارة المخزون على تتبع المنتجات والمواد الخام وإدارة المستويات المثالية للمخزون وتنبيهك عند الحاجة إلى إعادة الطلب.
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
                  <TabsTrigger value="view">عرض المخزون</TabsTrigger>
                  <TabsTrigger value="add">إضافة عنصر جديد</TabsTrigger>
                </TabsList>
                
                <TabsContent value="view" className="space-y-4">
                  <InventoryList />
                </TabsContent>
                
                <TabsContent value="add" className="space-y-4">
                  <InventoryForm onSuccess={() => setActiveTab("view")} />
                </TabsContent>
              </Tabs>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Inventory;
