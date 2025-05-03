
import React from "react";
import { MarketingChannel } from "@/types/business-info";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface MarketingChannelDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  currentChannel: MarketingChannel | null;
  formData: Omit<MarketingChannel, "id">;
  setFormData: React.Dispatch<React.SetStateAction<Omit<MarketingChannel, "id">>>;
  onSave: () => void;
}

export const MarketingChannelDialog: React.FC<MarketingChannelDialogProps> = ({
  isOpen,
  setIsOpen,
  currentChannel,
  formData,
  setFormData,
  onSave
}) => {
  const handleChannelInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "budget" ? Number(value) : value
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            إلغاء
          </Button>
          <Button onClick={onSave}>
            حفظ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
