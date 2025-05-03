
import React from "react";
import { Button } from "@/components/ui/button";
import { Download, FileEdit } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

export function CostsHeader() {
  const handleExportPDF = () => {
    toast.info("قريباً", {
      description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
    });
  };

  return (
    <div className="flex justify-between items-center">
      <h2 className="text-3xl font-bold tracking-tight">تحليل وتقارير التكاليف</h2>
      <div className="flex space-x-2 space-x-reverse">
        <Button 
          variant="outline" 
          onClick={handleExportPDF}
          className="flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          تصدير PDF
        </Button>
        <Button 
          variant="default" 
          className="flex items-center gap-2"
          asChild
        >
          <Link to="/business-info">
            <FileEdit className="h-4 w-4" />
            تعديل البيانات
          </Link>
        </Button>
      </div>
    </div>
  );
}
