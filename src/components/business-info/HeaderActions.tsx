
import React from 'react';
import { Button } from "@/components/ui/button";
import { FileDown, FileUp, RefreshCw, Save } from "lucide-react";

interface HeaderActionsProps {
  handleReturn: () => void;
  handleRefresh: () => void;
  handleExport: () => void;
  handleImport: () => void;
  handleSave: () => void;
  isLoading: boolean;
  isSaving: boolean;
  hasPendingChanges: boolean;
}

export const HeaderActions = ({
  handleReturn,
  handleRefresh,
  handleExport,
  handleImport,
  handleSave,
  isLoading,
  isSaving,
  hasPendingChanges
}: HeaderActionsProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {hasPendingChanges && (
        <span className="text-amber-500 text-sm">• تم إجراء تغييرات غير محفوظة</span>
      )}
      <Button
        variant="outline"
        size="sm"
        onClick={handleReturn}
      >
        العودة إلى الملخص
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={handleRefresh}
        disabled={isLoading}
      >
        <RefreshCw size={16} className="ml-1" />
        تحديث
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={handleExport}
        disabled={isLoading}
      >
        <FileDown size={16} className="ml-1" />
        تصدير
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={handleImport}
        disabled={isLoading}
      >
        <FileUp size={16} className="ml-1" />
        استيراد
      </Button>
      <Button
        variant="default"
        size="sm"
        onClick={handleSave}
        disabled={isLoading || isSaving || !hasPendingChanges}
      >
        <Save size={16} className="ml-1" />
        حفظ التغييرات
      </Button>
    </div>
  );
};
