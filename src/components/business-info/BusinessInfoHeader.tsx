
import React from "react";
import { Button } from "@/components/ui/button";
import { Save, FileOutput, FileInput } from "lucide-react";

interface BusinessInfoHeaderProps {
  onSave: () => Promise<void>;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const BusinessInfoHeader: React.FC<BusinessInfoHeaderProps> = ({
  onSave,
  onExport,
  onImport
}) => {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold">مركز معلومات النشاط التجاري</h1>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onExport}>
          <FileOutput className="ml-2 h-4 w-4" />
          تصدير البيانات
        </Button>
        <div className="relative">
          <input
            type="file"
            id="file-import"
            accept=".json"
            onChange={onImport}
            className="hidden"
          />
          <Button variant="outline" onClick={() => document.getElementById("file-import")?.click()}>
            <FileInput className="ml-2 h-4 w-4" />
            استيراد البيانات
          </Button>
        </div>
        <Button onClick={onSave}>
          <Save className="ml-2 h-4 w-4" />
          حفظ البيانات
        </Button>
      </div>
    </div>
  );
};
