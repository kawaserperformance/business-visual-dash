import React, { useState } from "react";
import { MarketInfo, Competitor } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

interface MarketInfoFormProps {
  data: MarketInfo;
  onUpdate: (data: Partial<MarketInfo>) => void;
  onFieldChange?: () => void;
}

export const MarketInfoForm: React.FC<MarketInfoFormProps> = ({ data, onUpdate, onFieldChange }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentCompetitor, setCurrentCompetitor] = useState<Competitor | null>(null);
  const [formData, setFormData] = useState<Omit<Competitor, "id">>({
    name: "",
    strengths: "",
    weaknesses: "",
    marketShare: 0
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === "marketShare") {
      onUpdate({ [name]: Number(value) });
    } else if (name === "marketSize" || name === "marketGrowthRate") {
      onUpdate({ [name]: Number(value) });
    } else {
      onUpdate({ [name]: value });
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  const handleCompetitorInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "marketShare" ? Number(value) : value
    });
  };

  const openAddDialog = () => {
    setCurrentCompetitor(null);
    setFormData({
      name: "",
      strengths: "",
      weaknesses: "",
      marketShare: 0
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (competitor: Competitor) => {
    setCurrentCompetitor(competitor);
    setFormData({
      name: competitor.name,
      strengths: competitor.strengths,
      weaknesses: competitor.weaknesses,
      marketShare: competitor.marketShare || 0
    });
    setIsDialogOpen(true);
  };

  const handleSaveCompetitor = () => {
    const newCompetitors = [...data.competitors];
    
    if (currentCompetitor) {
      // Edit existing competitor
      const index = newCompetitors.findIndex(c => c.id === currentCompetitor.id);
      if (index !== -1) {
        newCompetitors[index] = { ...currentCompetitor, ...formData };
      }
    } else {
      // Add new competitor
      newCompetitors.push({
        id: Date.now().toString(),
        ...formData
      });
    }
    
    onUpdate({
      competitors: newCompetitors
    });
    
    if (onFieldChange) {
      onFieldChange();
    }
    
    setIsDialogOpen(false);
  };

  const handleDeleteCompetitor = (id: string) => {
    const newCompetitors = data.competitors.filter(c => c.id !== id);
    onUpdate({
      competitors: newCompetitors
    });
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>معلومات السوق والمنافسة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="targetMarket">السوق المستهدف</Label>
              <Textarea
                id="targetMarket"
                name="targetMarket"
                value={data.targetMarket}
                onChange={handleInputChange}
                placeholder="وصف للسوق المستهدف"
                rows={3}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="targetAudience">الجمهور المستهدف</Label>
              <Textarea
                id="targetAudience"
                name="targetAudience"
                value={data.targetAudience}
                onChange={handleInputChange}
                placeholder="وصف للجمهور المستهدف والشرائح المستهدفة"
                rows={3}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="marketSize">حجم السوق (ريال سعودي)</Label>
              <Input
                id="marketSize"
                name="marketSize"
                type="number"
                value={data.marketSize}
                onChange={handleInputChange}
                min={0}
                step={1000}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="marketShare">الحصة السوقية المتوقعة (%)</Label>
              <Input
                id="marketShare"
                name="marketShare"
                type="number"
                value={data.marketShare}
                onChange={handleInputChange}
                min={0}
                max={100}
                step={0.1}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="marketGrowthRate">معدل نمو السوق السنوي (%)</Label>
              <Input
                id="marketGrowthRate"
                name="marketGrowthRate"
                type="number"
                value={data.marketGrowthRate}
                onChange={handleInputChange}
                min={0}
                max={100}
                step={0.1}
              />
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex flex-row items-center justify-between">
            <h3 className="text-lg font-medium">المنافسون</h3>
            <Button onClick={openAddDialog}>
              <Plus className="ml-2 h-4 w-4" />
              إضافة منافس
            </Button>
          </div>
          
          {data.competitors.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              لم يتم إضافة أي منافسين بعد.
              <br />
              اضغط على زر "إضافة منافس" لإضافة منافس جديد.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-right py-3 px-4 border-b">اسم المنافس</th>
                    <th className="text-right py-3 px-4 border-b">نقاط القوة</th>
                    <th className="text-right py-3 px-4 border-b">نقاط الضعف</th>
                    <th className="text-right py-3 px-4 border-b">الحصة السوقية (%)</th>
                    <th className="text-center py-3 px-4 border-b">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {data.competitors.map((competitor) => (
                    <tr key={competitor.id} className="hover:bg-muted/50">
                      <td className="py-3 px-4 border-b">{competitor.name}</td>
                      <td className="py-3 px-4 border-b">{competitor.strengths}</td>
                      <td className="py-3 px-4 border-b">{competitor.weaknesses}</td>
                      <td className="py-3 px-4 border-b">{competitor.marketShare || "-"}%</td>
                      <td className="py-3 px-4 border-b text-center">
                        <div className="flex justify-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openEditDialog(competitor)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteCompetitor(competitor.id)}>
                            <Trash className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>
              {currentCompetitor ? "تعديل منافس" : "إضافة منافس جديد"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم المنافس</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleCompetitorInputChange}
                placeholder="اسم الشركة المنافسة"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="strengths">نقاط القوة</Label>
              <Textarea
                id="strengths"
                name="strengths"
                value={formData.strengths}
                onChange={handleCompetitorInputChange}
                placeholder="نقاط قوة المنافس"
                rows={2}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="weaknesses">نقاط الضعف</Label>
              <Textarea
                id="weaknesses"
                name="weaknesses"
                value={formData.weaknesses}
                onChange={handleCompetitorInputChange}
                placeholder="نقاط ضعف المنافس"
                rows={2}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="marketShare">الحصة السوقية (%)</Label>
              <Input
                id="marketShare"
                name="marketShare"
                type="number"
                value={formData.marketShare}
                onChange={handleCompetitorInputChange}
                min={0}
                max={100}
                step={0.1}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSaveCompetitor}>
              حفظ
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
