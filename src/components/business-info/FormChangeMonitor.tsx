
import React, { useEffect, useState } from 'react';
import { toast } from "sonner";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";

interface FormChangeMonitorProps {
  pendingChanges: boolean;
  isOnline: boolean;
  lastSaveTime: Date | null;
  autoSaveEnabled?: boolean;
}

export const FormChangeMonitor: React.FC<FormChangeMonitorProps> = ({
  pendingChanges,
  isOnline,
  lastSaveTime,
  autoSaveEnabled = true
}) => {
  const [toastId, setToastId] = useState<string | null>(null);
  const [timeSinceLastSave, setTimeSinceLastSave] = useState<string>('');
  
  // Update time since last save
  useEffect(() => {
    if (!lastSaveTime) return;
    
    const updateTimer = () => {
      const now = new Date();
      const diffMs = now.getTime() - lastSaveTime.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffSecs = Math.floor((diffMs % 60000) / 1000);
      
      if (diffMins > 0) {
        setTimeSinceLastSave(`${diffMins} دقيقة ${diffSecs} ثانية`);
      } else {
        setTimeSinceLastSave(`${diffSecs} ثانية`);
      }
    };
    
    updateTimer();
    const interval = setInterval(updateTimer, 10000);
    
    return () => clearInterval(interval);
  }, [lastSaveTime]);
  
  // Show appropriate toast based on state
  useEffect(() => {
    // Dismiss existing toast if any
    if (toastId) {
      toast.dismiss(toastId);
      setToastId(null);
    }
    
    let newToastId: string | null = null;
    
    if (pendingChanges) {
      if (!isOnline) {
        // Offline with pending changes
        newToastId = toast.warning(
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>التغييرات محفوظة محلياً فقط</span>
          </div>,
          {
            id: 'form-changes',
            description: "سيتم مزامنة التغييرات عند استعادة الاتصال",
            duration: 0 // Persistent
          }
        ) as string;
        setToastId(newToastId);
      } else if (autoSaveEnabled) {
        // Online with pending changes and autosave
        newToastId = toast.info(
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>هناك تغييرات لم يتم حفظها بعد</span>
          </div>,
          {
            id: 'form-changes',
            description: "سيتم الحفظ تلقائياً بعد قليل"
          }
        ) as string;
        setToastId(newToastId);
      }
    } else if (lastSaveTime && timeSinceLastSave) {
      // Successfully saved
      newToastId = toast.success(
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          <span>تم حفظ جميع التغييرات</span>
        </div>,
        {
          id: 'form-changes',
          description: `آخر حفظ منذ ${timeSinceLastSave}`,
          duration: 3000
        }
      ) as string;
      setToastId(newToastId);
    }
    
    // Clean up toast when component unmounts
    return () => {
      if (toastId) toast.dismiss(toastId);
    };
  }, [pendingChanges, isOnline, autoSaveEnabled, lastSaveTime, timeSinceLastSave, toastId]);
  
  // This component doesn't render anything directly
  return null;
};
