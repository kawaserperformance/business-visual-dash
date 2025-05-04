
import React from "react";
import { InfoIcon } from "lucide-react";
import { Link } from "react-router-dom";

export const InfoAlert = () => (
  <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-all duration-300">
    <div className="flex gap-3 items-start">
      <InfoIcon className="text-primary shrink-0 mt-1" />
      <div>
        <h3 className="font-bold text-custom-navy dark:text-blue-300">صفحة تقارير وتحليل</h3>
        <p className="text-muted-foreground text-sm">
          هذه الصفحة تعرض تقارير وتحليلات نقطة التعادل. يمكنك الضغط على زر "تعديل" لتغيير البيانات مباشرة، أو الانتقال إلى{" "}
          <Link to="/business-info" className="font-semibold underline underline-offset-2 text-primary hover:text-primary/80 transition-colors">
            صفحة بيانات النشاط
          </Link> لتعديل تفاصيل أكثر.
        </p>
      </div>
    </div>
  </div>
);
