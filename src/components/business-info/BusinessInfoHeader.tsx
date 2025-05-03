
import React from "react";
import { Button } from "@/components/ui/button";
import { Save, FileOutput, FileInput, HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl md:text-3xl font-bold">مركز معلومات النشاط التجاري</h1>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <HelpCircle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="max-w-sm">
              <p>هنا يمكنك إدارة كافة معلومات نشاطك التجاري وحفظها واستيرادها وتصديرها.</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      <div className="flex gap-2 w-full md:w-auto">
        <Button 
          variant="outline" 
          onClick={onExport}
          className="flex-1 md:flex-none hover:bg-muted/80 transition-colors"
        >
          <FileOutput className="ml-2 h-4 w-4" />
          تصدير البيانات
        </Button>
        <div className="relative flex-1 md:flex-none">
          <input
            type="file"
            id="file-import"
            accept=".json"
            onChange={onImport}
            className="hidden"
          />
          <Button 
            variant="outline" 
            onClick={() => document.getElementById("file-import")?.click()}
            className="w-full md:w-auto hover:bg-muted/80 transition-colors"
          >
            <FileInput className="ml-2 h-4 w-4" />
            استيراد البيانات
          </Button>
        </div>
        <Button 
          onClick={onSave}
          className="flex-1 md:flex-none bg-primary hover:bg-primary/90 transition-colors"
        >
          <Save className="ml-2 h-4 w-4" />
          حفظ البيانات
        </Button>
      </div>
    </div>
  );
};
