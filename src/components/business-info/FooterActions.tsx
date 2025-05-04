
import React from 'react';
import { Button } from "@/components/ui/button";
import { Save, X } from "lucide-react";

interface FooterActionsProps {
  hasPendingChanges: boolean;
  handleRefresh: () => void;
  handleSave: () => void;
  isSaving: boolean;
  lastSyncedAt: Date | null;
}

export const FooterActions = ({ 
  hasPendingChanges, 
  handleRefresh, 
  handleSave, 
  isSaving,
  lastSyncedAt 
}: FooterActionsProps) => {
  return (
    <>
      <div className="flex justify-end gap-2 mt-4">
        {hasPendingChanges && (
          <>
            <Button 
              variant="outline" 
              onClick={handleRefresh} 
              className="gap-1"
            >
              <X size={18} /> إلغاء التغييرات
            </Button>
            <Button 
              onClick={handleSave} 
              className="gap-1 bg-primary hover:bg-primary/90"
              disabled={isSaving}
            >
              <Save size={18} /> حفظ التغييرات
            </Button>
          </>
        )}
      </div>
      
      {lastSyncedAt && (
        <p className="text-xs text-muted-foreground text-center mt-4">
          آخر مزامنة: {new Date(lastSyncedAt).toLocaleString('ar-SA')}
        </p>
      )}
    </>
  );
};
