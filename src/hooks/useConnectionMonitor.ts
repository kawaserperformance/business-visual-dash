
import { useEffect, useState } from 'react';
import { toast } from "sonner";
import { getPendingChangesState } from '@/contexts/dataSyncUtils';

/**
 * Hook لمراقبة حالة الاتصال بالإنترنت
 */
export function useConnectionMonitor(
  onOnlineStatusChange: (isOnline: boolean) => void,
  triggerSync: () => void
) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  useEffect(() => {
    // التعامل مع استعادة الاتصال
    const handleOnline = () => {
      setIsOnline(true);
      onOnlineStatusChange(true);
      
      const hasPendingChanges = getPendingChangesState();
      if (hasPendingChanges) {
        toast.info('استعادة الاتصال، جاري مزامنة التغييرات...');
        triggerSync();
      } else {
        toast.success('تم استعادة الاتصال');
      }
    };
    
    // التعامل مع فقدان الاتصال
    const handleOffline = () => {
      setIsOnline(false);
      onOnlineStatusChange(false);
      toast.warning('انقطع الاتصال بالإنترنت، سيتم حفظ التغييرات محلياً');
    };
    
    // إعداد مراقبي الأحداث
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      // إزالة مراقبي الأحداث عند تفكيك المكون
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [onOnlineStatusChange, triggerSync]);
  
  return isOnline;
}
