
import React, { useState } from "react";
import { MarketingStrategy, MarketingChannel } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash, Edit } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

interface MarketingStrategyFormProps {
  data: MarketingStrategy;
  onUpdate: (data: Partial<MarketingStrategy>) => void;
}

export const MarketingStrategyForm: React.FC<MarketingStrategyFormProps> = ({ data, onUpdate }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentChannel, setCurrentChannel] = useState<MarketingChannel | null>(null);
  const [formData, setFormData] = useState<Omit<MarketingChannel, "id">>({
    name: "",
    budget: 0,
    description: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onUpdate({ [name]: Number(value) });
  };

  const handleChannelInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "budget" ? Number(value) : value
    });
  };

  const calculateTotalChannelBudget = () => {
    return data.channels.reduce((total, channel) => total + channel.budget, 0);
  };

  const openAddDialog = () => {
    setCurrentChannel(null);
    setFormData({
      name: "",
      budget: 0,
      description: ""
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (channel: MarketingChannel) => {
    setCurrentChannel(channel);
    setFormData({
      name: channel.name,
      budget: channel.budget,
      description: channel.description
    });
    setIsDialogOpen(true);
  };

  const handleSaveChannel = () => {
    const newChannels = [...data.channels];
    
    if (currentChannel) {
      // Edit existing channel
      const index = newChannels.findIndex(c => c.id === currentChannel.id);
      if (index !== -1) {
        newChannels[index] = { ...currentChannel, ...formData };
      }
    } else {
      // Add new channel
      newChannels.push({
        id: Date.now().toString(),
        ...formData
      });
    }
    
    onUpdate({
      channels: newChannels
    });
    
    setIsDialogOpen(false);
  };

  const handleDeleteChannel = (id: string) => {
    const newChannels = data.channels.filter(c => c.id !== id);
    onUpdate({
      channels: newChannels
    });
  };

  const totalChannelBudget = calculateTotalChannelBudget();
  const remainingBudget = data.marketingBudget - totalChannelBudget;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>استراتيجية التسويق</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="marketingBudget">الميزانية التسويقية الشهرية (ريال)</Label>
              <Input
                id="marketingBudget"
                name="marketingBudget"
                type="number"
                value={data.marketingBudget}
                onChange={handleInputChange}
                min={0}
                step={100}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="advertisingCostPercentage">نسبة تكلفة الإعلانات من الإيرادات (%)</Label>
              <Input
                id="advertisingCostPercentage"
                name="advertisingCostPercentage"
                type="number"
                value={data.advertisingCostPercentage}
                onChange={handleInputChange}
                min={0}
                max={100}
                step={0.1}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="contentProductionCost">تكلفة إنتاج المحتوى الشهرية (ريال)</Label>
              <Input
                id="contentProductionCost"
                name="contentProductionCost"
                type="number"
                value={data.contentProductionCost}
                onChange={handleInputChange}
                min={0}
                step={100}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="influencerMarketingCost">تكلفة التسويق بالمؤثرين الشهرية (ريال)</Label>
              <Input
                id="influencerMarketingCost"
                name="influencerMarketingCost"
                type="number"
                value={data.influencerMarketingCost}
                onChange={handleInputChange}
                min={0}
                step={100}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="marketingTeamCost">تكلفة فريق التسويق الشهرية (ريال)</Label>
              <Input
                id="marketingTeamCost"
                name="marketingTeamCost"
                type="number"
                value={data.marketingTeamCost}
                onChange={handleInputChange}
                min={0}
                step={100}
              />
            </div>
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex flex-row items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">قنوات التسويق</h3>
              <p className="text-sm text-muted-foreground">
                الميزانية المتبقية: <span className={remainingBudget < 0 ? "text-destructive font-bold" : ""}>{remainingBudget.toFixed(2)}</span> ريال
              </p>
            </div>
            <Button onClick={openAddDialog}>
              <Plus className="ml-2 h-4 w-4" />
              إضافة قناة
            </Button>
          </div>
          
          {data.channels.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              لم يتم إضافة أي قنوات تسويقية بعد.
              <br />
              اضغط على زر "إضافة قناة" لإضافة قناة تسويقية جديدة.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="text-right py-3 px-4 border-b">اسم القناة</th>
                    <th className="text-right py-3 px-4 border-b">الميزانية (ريال)</th>
                    <th className="text-right py-3 px-4 border-b">الوصف</th>
                    <th className="text-center py-3 px-4 border-b">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {data.channels.map((channel) => (
                    <tr key={channel.id} className="hover:bg-muted/50">
                      <td className="py-3 px-4 border-b">{channel.name}</td>
                      <td className="py-3 px-4 border-b">{channel.budget}</td>
                      <td className="py-3 px-4 border-b">{channel.description}</td>
                      <td className="py-3 px-4 border-b text-center">
                        <div className="flex justify-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => openEditDialog(channel)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteChannel(channel.id)}>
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
              {currentChannel ? "تعديل قناة تسويقية" : "إضافة قناة تسويقية جديدة"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم القناة</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChannelInputChange}
                placeholder="مثال: وسائل التواصل الاجتماعي، الإعلانات المدفوعة، إلخ"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="budget">الميزانية (ريال)</Label>
              <Input
                id="budget"
                name="budget"
                type="number"
                value={formData.budget}
                onChange={handleChannelInputChange}
                min={0}
                step={100}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">وصف القناة</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChannelInputChange}
                placeholder="وصف مختصر للقناة التسويقية والهدف منها"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSaveChannel}>
              حفظ
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
