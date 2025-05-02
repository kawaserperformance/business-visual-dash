
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import { toast } from "@/components/ui/sonner";

interface SavePlanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planName: string;
  setPlanName: (name: string) => void;
  onSave: () => void;
  onSaveAndReturn: () => void;
  scenarioExists: boolean;
}

export function SavePlanDialog({
  open,
  onOpenChange,
  planName,
  setPlanName,
  onSave,
  onSaveAndReturn,
  scenarioExists,
}: SavePlanDialogProps) {
  const [localPlanName, setLocalPlanName] = useState<string>(planName);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalPlanName(e.target.value);
  };

  const handleSave = () => {
    if (!localPlanName.trim()) {
      toast.error("الرجاء إدخال اسم للخطة");
      return;
    }
    
    // Update the name in parent component
    setPlanName(localPlanName);
    
    // Call save function
    onSave();
    
    // Close dialog
    onOpenChange(false);
  };
  
  const handleSaveAndReturn = () => {
    if (!localPlanName.trim()) {
      toast.error("الرجاء إدخال اسم للخطة");
      return;
    }
    
    // Update the name in parent component
    setPlanName(localPlanName);
    
    // Call save and return function
    onSaveAndReturn();
    
    // Close dialog
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>حفظ خطة الميزانية</DialogTitle>
          <DialogDescription>
            {scenarioExists 
              ? "ستقوم بتحديث خطة ميزانية موجودة. هل تود المتابعة؟"
              : "أدخل اسماً لخطة الميزانية الجديدة"}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="planName" className="text-right col-span-1">
              اسم الخطة
            </Label>
            <Input
              id="planName"
              value={localPlanName}
              onChange={handleNameChange}
              className="col-span-3"
              dir="rtl"
              autoFocus
            />
          </div>
        </div>
        <DialogFooter className="flex space-x-2 rtl:space-x-reverse">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            إلغاء
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save size={16} />
            حفظ
          </Button>
          <Button onClick={handleSaveAndReturn} variant="default" className="gap-2">
            <Save size={16} />
            حفظ والعودة للوحة التحكم
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
