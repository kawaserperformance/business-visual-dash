
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductionTabContent } from './ProductionTabContent';
import { CostsTabContent } from './CostsTabContent';
import { MarketingTabContent } from './MarketingTabContent';
import { BusinessParams } from '@/utils/calculationUtils';

interface GuidedInputFormProps {
  localParams: BusinessParams;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
  handleCancel: () => void;
}

export function GuidedInputForm({
  localParams,
  activeTab,
  setActiveTab,
  handleInputChange,
  handleSubmit,
  handleCancel
}: GuidedInputFormProps) {
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>إدخال بيانات النشاط التجاري</CardTitle>
        <CardDescription>
          أدخل البيانات الأساسية لنشاطك التجاري لحساب نقطة التعادل والتحليلات المالية
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="production">الإنتاج والمبيعات</TabsTrigger>
            <TabsTrigger value="costs">التكاليف</TabsTrigger>
            <TabsTrigger value="marketing">التسويق</TabsTrigger>
          </TabsList>
          
          <TabsContent value="production" className="space-y-4">
            <ProductionTabContent 
              localParams={localParams} 
              handleInputChange={handleInputChange} 
            />
          </TabsContent>
          
          <TabsContent value="costs" className="space-y-4">
            <CostsTabContent 
              localParams={localParams} 
              handleInputChange={handleInputChange} 
            />
          </TabsContent>
          
          <TabsContent value="marketing" className="space-y-4">
            <MarketingTabContent 
              localParams={localParams} 
              handleInputChange={handleInputChange} 
            />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={handleCancel}>
          إلغاء
        </Button>
        <Button onClick={handleSubmit}>
          حفظ وعرض النتائج
        </Button>
      </CardFooter>
    </Card>
  );
}
