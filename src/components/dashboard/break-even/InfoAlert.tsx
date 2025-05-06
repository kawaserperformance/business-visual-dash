
import React from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function InfoAlert() {
  return (
    <Alert className="bg-primary/5 border-primary/30 text-primary-foreground">
      <InfoIcon className="h-5 w-5 text-primary" />
      <AlertTitle className="text-primary font-medium mt-1">تحليل نقطة التعادل</AlertTitle>
      <AlertDescription className="text-muted-foreground mt-1">
        يساعدك هذا التحليل على فهم عدد الوحدات التي يجب بيعها لتغطية التكاليف وبدء تحقيق الأرباح.
        يمكنك <Link to="/business-info" className="text-primary hover:underline">إدارة بيانات النشاط التجاري</Link> لتحسين دقة التحليل.
      </AlertDescription>
    </Alert>
  );
}
