
import React from "react";
import { Button } from "@/components/ui/button";
import { Save, Download } from "lucide-react";
import { toast } from "sonner";

interface CostsHeaderProps {
  onSaveData: () => Promise<void>;
  saveLoading: boolean;
}

export function CostsHeader({ onSaveData, saveLoading }: CostsHeaderProps) {
  const handleExportPDF = () => {
    toast({
      title: "قريباً",
      description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
    });
  };

  return (
    <div className="flex justify-between items-center">
      <h2 className="text-3xl font-bold tracking-tight">تحليل التكاليف</h2>
      <div className="flex space-x-2 space-x-reverse">
        <Button 
          onClick={onSaveData} 
          disabled={saveLoading}
          className="flex items-center gap-2"
        >
          <Save className="h-4 w-4" />
          حفظ البيانات
        </Button>
        <Button 
          variant="outline" 
          onClick={handleExportPDF}
          className="flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          تصدير PDF
        </Button>
      </div>
    </div>
  );
}
