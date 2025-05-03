
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BusinessParams } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useInputForm } from "@/hooks/useInputForm";
import { ProductionTabContent } from "./inputs/ProductionTabContent";
import { CostsTabContent } from "./inputs/CostsTabContent";
import { MarketingTabContent } from "./inputs/MarketingTabContent";

interface InputFormProps {
  businessParams?: BusinessParams;
  onUpdateParams?: (params: BusinessParams) => void;
}

export function InputForm({ businessParams: externalParams, onUpdateParams }: InputFormProps = {}) {
  const { businessParams: contextParams, updateBusinessParams, saveAllData } = useBusinessContext();
  
  const { localParams, handleInputChange, handleSubmit } = useInputForm({
    businessParams: externalParams || contextParams,
    onUpdateParams,
    saveAllData,
    updateBusinessParams
  });

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>بيانات المشروع</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="production">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="production">بيانات الإنتاج</TabsTrigger>
              <TabsTrigger value="costs">التكاليف</TabsTrigger>
              <TabsTrigger value="marketing">التسويق</TabsTrigger>
            </TabsList>
            
            <TabsContent value="production" className="space-y-4 mt-4">
              <ProductionTabContent 
                localParams={localParams} 
                handleInputChange={handleInputChange} 
              />
            </TabsContent>
            
            <TabsContent value="costs" className="space-y-4 mt-4">
              <CostsTabContent 
                localParams={localParams} 
                handleInputChange={handleInputChange} 
              />
            </TabsContent>
            
            <TabsContent value="marketing" className="space-y-4 mt-4">
              <MarketingTabContent 
                localParams={localParams} 
                handleInputChange={handleInputChange} 
              />
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 flex justify-end">
            <Button type="submit">تحديث الحسابات وحفظ البيانات</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
