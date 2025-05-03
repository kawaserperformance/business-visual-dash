
import React from "react";
import { Button } from "@/components/ui/button";
import { SaveAll, Download, Upload } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ConnectionStatus } from "./layout/ConnectionStatus";

interface BusinessInfoHeaderProps {
  onSave: () => void;
  onExport: () => void;
  onImport: () => void;
  completionPercentage: number;
  lastSaveTime: Date | null;
  isOnline: boolean;
  hasPendingChanges: boolean;
}

export function BusinessInfoHeader({
  onSave,
  onExport,
  onImport,
  completionPercentage,
  lastSaveTime,
  isOnline,
  hasPendingChanges
}: BusinessInfoHeaderProps) {
  // تنسيق وقت آخر حفظ
  const formatSaveTime = (date: Date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  return (
    <Card className="p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex-1 w-full">
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm font-medium">اكتمال البيانات</div>
            <div className="text-sm">{completionPercentage}%</div>
          </div>
          <div className="w-full">
            <Progress value={completionPercentage} className="h-2" />
          </div>
          
          <div className="flex items-center justify-between mt-2">
            <ConnectionStatus 
              isOnline={isOnline} 
              hasPendingChanges={hasPendingChanges} 
              lastSyncedAt={lastSaveTime}
              onSyncClick={onSave}
            />
            
            <div className="text-sm text-muted-foreground">
              {lastSaveTime && (
                <span>آخر حفظ: {formatSaveTime(lastSaveTime)}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <Button size="sm" onClick={onImport} variant="outline">
            <Upload className="h-4 w-4 ml-1" />
            استيراد
          </Button>
          <Button size="sm" onClick={onExport} variant="outline">
            <Download className="h-4 w-4 ml-1" />
            تصدير
          </Button>
          <Button size="sm" onClick={onSave} disabled={!isOnline && hasPendingChanges}>
            <SaveAll className="h-4 w-4 ml-1" />
            حفظ
          </Button>
        </div>
      </div>
    </Card>
  );
}
