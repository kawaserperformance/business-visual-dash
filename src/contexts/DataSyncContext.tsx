
import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { useAuth } from "@/contexts/AuthContext";
import { 
  DataSyncContextType, 
  DEFAULT_SYNC_INTERVAL
} from './dataSyncTypes';
import { 
  getPendingChangesState, 
  getLastSyncTime
} from './dataSyncUtils';
import { 
  syncDataToSupabase, 
  getDataFromStorage, 
  syncAllPendingChanges
} from './dataSyncOperations';
import { useConnectionMonitor } from '@/hooks/useConnectionMonitor';

const DataSyncContext = createContext<DataSyncContextType | undefined>(undefined);

interface DataSyncProviderProps {
  children: ReactNode;
}

export const DataSyncProvider = ({ children }: DataSyncProviderProps) => {
  const { user } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  
  // تحميل حالة المزامنة من التخزين المحلي عند التركيب
  useEffect(() => {
    const lastSyncTime = getLastSyncTime();
    if (lastSyncTime) {
      setLastSyncedAt(lastSyncTime);
    }
    
    const pendingChanges = getPendingChangesState();
    setHasPendingChanges(pendingChanges);
  }, []);
  
  // تعيين معالج تغيير حالة الاتصال
  const handleOnlineStatusChange = (online: boolean) => {
    // الاستجابة لتغييرات حالة الاتصال تتم في useConnectionMonitor
  };
  
  // معالج المزامنة
  const triggerSync = async (): Promise<void> => {
    if (isSyncing) return;
    setIsSyncing(true);
    
    try {
      const success = await syncAllPendingChanges(user?.id, isOnline);
      if (success) {
        setHasPendingChanges(false);
        setLastSyncedAt(new Date());
      }
    } finally {
      setIsSyncing(false);
    }
  };
  
  // مراقبة حالة الاتصال باستخدام hook مخصص
  const isOnline = useConnectionMonitor(handleOnlineStatusChange, triggerSync);
  
  // إعداد مزامنة دورية
  useEffect(() => {
    if (!user) return;
    
    const interval = setInterval(() => {
      if (isOnline && hasPendingChanges) {
        triggerSync();
      }
    }, DEFAULT_SYNC_INTERVAL);
    
    return () => clearInterval(interval);
  }, [user, isOnline, hasPendingChanges]);
  
  // وظيفة حفظ البيانات
  const syncData = async <T,>(key: string, data: T): Promise<boolean> => {
    const result = await syncDataToSupabase(user?.id, key, data, isOnline);
    
    if (!isOnline) {
      setHasPendingChanges(true);
    }
    
    return result;
  };
  
  // وظيفة جلب البيانات
  const getData = async <T,>(key: string, defaultValue?: T): Promise<T | null> => {
    return await getDataFromStorage(user?.id, key, defaultValue, isOnline);
  };

  // تكوين قيمة السياق
  const value = {
    isOnline,
    isSyncing,
    lastSyncedAt,
    hasPendingChanges,
    syncData,
    getData,
    triggerSync
  };

  return (
    <DataSyncContext.Provider value={value}>
      {children}
    </DataSyncContext.Provider>
  );
};

// Hook لاستخدام سياق مزامنة البيانات
export const useDataSync = (): DataSyncContextType => {
  const context = useContext(DataSyncContext);
  
  if (context === undefined) {
    throw new Error('يجب استخدام useDataSync داخل DataSyncProvider');
  }
  
  return context;
};
