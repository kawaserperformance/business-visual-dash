
import React, { useEffect, useState, useRef } from 'react';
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
  const lastPendingState = useRef<boolean>(false);
  const notificationDelay = useRef<NodeJS.Timeout | null>(null);
  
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
    const interval = setInterval(updateTimer, 10000); // Update less frequently (10s)
    
    return () => clearInterval(interval);
  }, [lastSaveTime]);
  
  // Show appropriate toast based on state with debounce
  useEffect(() => {
    // Skip if state hasn't changed to reduce notifications
    if (lastPendingState.current === pendingChanges && toastId) {
      return;
    }
    
    // Update last state
    lastPendingState.current = pendingChanges;
    
    // Clear any existing notification delay
    if (notificationDelay.current) {
      clearTimeout(notificationDelay.current);
    }
    
    // Add a small delay before showing new notifications to prevent flicker
    notificationDelay.current = setTimeout(() => {
      // Dismiss existing toast if any
      if (toastId) {
        toast.dismiss(toastId);
        setToastId(null);
      }
      
      let newToastId = null;
      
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
          );
          setToastId(newToastId as string);
        } else if (autoSaveEnabled) {
          // Online with pending changes and autosave
          newToastId = toast.info(
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>هناك تغييرات لم يتم حفظها بعد</span>
            </div>,
            {
              id: 'form-changes',
              description: "سيتم الحفظ تلقائياً بعد قليل",
              duration: 5000 // Show briefly
            }
          );
          setToastId(newToastId as string);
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
        );
        setToastId(newToastId as string);
      }
    }, 500); // Small delay to prevent toast flicker
    
    // Clean up timer
    return () => {
      if (notificationDelay.current) {
        clearTimeout(notificationDelay.current);
      }
    };
  }, [pendingChanges, isOnline, autoSaveEnabled, lastSaveTime, timeSinceLastSave, toastId]);
  
  // Clean up toast when component unmounts
  useEffect(() => {
    return () => {
      if (toastId) toast.dismiss(toastId);
      if (notificationDelay.current) {
        clearTimeout(notificationDelay.current);
      }
    };
  }, [toastId]);
  
  // This component doesn't render anything directly
  return null;
};
