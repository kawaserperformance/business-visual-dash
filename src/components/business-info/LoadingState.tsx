
import React from "react";
import { Loader2 } from "lucide-react";

export const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-96 gap-4">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <div className="text-xl">جاري تحميل البيانات...</div>
    </div>
  );
};
