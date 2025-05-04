
import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

interface BusinessInfoEmptyStateProps {
  refreshData: () => Promise<void>;
  isLoading?: boolean;
}

export const BusinessInfoEmptyState: React.FC<BusinessInfoEmptyStateProps> = ({ 
  refreshData, 
  isLoading = false
}) => {
  return (
    <div className="p-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">بيانات النشاط التجاري</h2>
        <div className="text-center p-8 space-y-4">
          <p className="text-lg">لم يتم العثور على بيانات النشاط التجاري</p>
          <Button 
            onClick={refreshData}
            disabled={isLoading}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
          >
            <RefreshCw className={`ml-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            تحميل البيانات
          </Button>
        </div>
      </Card>
    </div>
  );
};
