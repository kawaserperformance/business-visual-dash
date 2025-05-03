
import React from "react";
import { Button } from "@/components/ui/button";
import { Download, FileEdit } from "lucide-react";
import { Link } from "react-router-dom";

interface BreakEvenHeaderProps {
  onExportPDF: () => void;
}

export function BreakEvenHeader({ onExportPDF }: BreakEvenHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <h2 className="text-3xl font-bold tracking-tight">تحليل نقطة التعادل</h2>
      <div className="flex space-x-2 space-x-reverse">
        <Button 
          variant="outline" 
          onClick={onExportPDF}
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
