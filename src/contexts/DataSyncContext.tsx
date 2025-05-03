
import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { supabase, isOffline } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

// Default sync interval in milliseconds (5 minutes)
const DEFAULT_SYNC_INTERVAL = 5 * 60 * 1000;

interface DataSyncContextType {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncedAt: Date | null;
  hasPendingChanges: boolean;
  syncData: <T>(key: string, data: T) => Promise<boolean>;
  getData: <T>(key: string, defaultValue?: T) => Promise<T | null>;
  triggerSync: () => Promise<void>;
}

const DataSyncContext = createContext<DataSyncContextType | undefined>(undefined);

interface DataSyncProviderProps {
  children: ReactNode;
}

export const DataSyncProvider = ({ children }: DataSyncProviderProps) => {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  
  // Load last synced time from local storage on mount
  useEffect(() => {
    const lastSyncedStr = localStorage.getItem('last_synced_at');
    if (lastSyncedStr) {
      setLastSyncedAt(new Date(lastSyncedStr));
    }
    
    const pendingChanges = localStorage.getItem('has_pending_changes') === 'true';
    setHasPendingChanges(pendingChanges);
  }, []);
  
  // Monitor online status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (hasPendingChanges) {
        toast.info('استعادة الاتصال، جاري مزامنة التغييرات...');
        triggerSync();
      } else {
        toast.success('تم استعادة الاتصال');
      }
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      toast.warning('انقطع الاتصال بالإنترنت، سيتم حفظ التغييرات محلياً');
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [hasPendingChanges]);
  
  // Setup periodic sync
  useEffect(() => {
    if (!user) return;
    
    const interval = setInterval(() => {
      if (isOnline && hasPendingChanges) {
        triggerSync();
      }
    }, DEFAULT_SYNC_INTERVAL);
    
    return () => clearInterval(interval);
  }, [user, isOnline, hasPendingChanges]);
  
  // Save data to local storage and optionally to Supabase
  const syncData = async <T,>(key: string, data: T): Promise<boolean> => {
    try {
      // Always save to local storage
      localStorage.setItem(`data_${key}`, JSON.stringify(data));
      
      // If offline or no user, mark as pending and return
      if (!isOnline || !user) {
        setHasPendingChanges(true);
        localStorage.setItem('has_pending_changes', 'true');
        return true;
      }
      
      // Try to save to Supabase
      if (user) {
        const { error } = await supabase
          .from('user_data')
          .upsert({
            user_id: user.id,
            key,
            data,
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'user_id,key'
          });
          
        if (error) {
          console.error('Error saving data to Supabase:', error);
          setHasPendingChanges(true);
          localStorage.setItem('has_pending_changes', 'true');
          return true; // Still succeeded locally
        }
      }
      
      // Update last synced time
      const now = new Date();
      setLastSyncedAt(now);
      localStorage.setItem('last_synced_at', now.toISOString());
      return true;
    } catch (error) {
      console.error('Error in syncData:', error);
      setHasPendingChanges(true);
      localStorage.setItem('has_pending_changes', 'true');
      return false;
    }
  };
  
  // Get data from local storage or Supabase
  const getData = async <T,>(key: string, defaultValue?: T): Promise<T | null> => {
    try {
      // Always try local storage first
      const localData = localStorage.getItem(`data_${key}`);
      if (localData) {
        return JSON.parse(localData);
      }
      
      // If offline or no user, return null or default
      if (!isOnline || !user) {
        return defaultValue || null;
      }
      
      // Try to get from Supabase
      if (user) {
        const { data, error } = await supabase
          .from('user_data')
          .select('data')
          .eq('user_id', user.id)
          .eq('key', key)
          .single();
          
        if (error) {
          console.error('Error getting data from Supabase:', error);
          return defaultValue || null;
        }
        
        if (data) {
          // Cache in local storage
          localStorage.setItem(`data_${key}`, JSON.stringify(data.data));
          return data.data;
        }
      }
      
      return defaultValue || null;
    } catch (error) {
      console.error('Error in getData:', error);
      return defaultValue || null;
    }
  };
  
  // Sync all pending changes
  const triggerSync = async (): Promise<void> => {
    if (!isOnline || !user) return;
    
    try {
      setIsSyncing(true);
      
      // Get all keys from localStorage that start with 'data_'
      const keys = Object.keys(localStorage).filter(key => key.startsWith('data_'));
      
      for (const fullKey of keys) {
        const key = fullKey.replace('data_', '');
        const data = localStorage.getItem(fullKey);
        
        if (data) {
          const parsedData = JSON.parse(data);
          
          // Save to Supabase
          const { error } = await supabase
            .from('user_data')
            .upsert({
              user_id: user.id,
              key,
              data: parsedData,
              updated_at: new Date().toISOString()
            }, {
              onConflict: 'user_id,key'
            });
            
          if (error) {
            console.error(`Error syncing ${key} to Supabase:`, error);
            throw error;
          }
        }
      }
      
      // Update sync status
      const now = new Date();
      setLastSyncedAt(now);
      localStorage.setItem('last_synced_at', now.toISOString());
      setHasPendingChanges(false);
      localStorage.setItem('has_pending_changes', 'false');
      
      toast.success('تمت مزامنة جميع البيانات بنجاح');
    } catch (error) {
      console.error('Error in triggerSync:', error);
      toast.error('فشلت عملية المزامنة، سيتم المحاولة لاحقاً');
    } finally {
      setIsSyncing(false);
    }
  };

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

// Hook to use the data sync context
export const useDataSync = (): DataSyncContextType => {
  const context = useContext(DataSyncContext);
  
  if (context === undefined) {
    throw new Error('useDataSync must be used within a DataSyncProvider');
  }
  
  return context;
};
