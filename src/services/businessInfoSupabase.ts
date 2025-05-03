import { supabase, isOffline } from "@/integrations/supabase/client";
import { BusinessInformation } from "@/types/business-info";
import { toast } from "sonner";

// Default sync interval in milliseconds (5 minutes)
const DEFAULT_SYNC_INTERVAL = 5 * 60 * 1000;

// Storage keys
const LAST_SYNCED_KEY = 'business_info_last_synced';
const OFFLINE_CHANGES_KEY = 'business_info_offline_changes';
const BUSINESS_INFO_CACHE_KEY = 'business_info_cache';

// Get the last synced timestamp from local storage
const getLastSyncedTimestamp = (): string | null => {
  return localStorage.getItem(LAST_SYNCED_KEY);
};

// Set the last synced timestamp in local storage
const setLastSyncedTimestamp = (timestamp: string): void => {
  localStorage.setItem(LAST_SYNCED_KEY, timestamp);
};

// Check if we have pending offline changes
const hasPendingOfflineChanges = (): boolean => {
  return localStorage.getItem(OFFLINE_CHANGES_KEY) === 'true';
};

// Mark that we have pending offline changes
const setPendingOfflineChanges = (hasPending: boolean): void => {
  if (hasPending) {
    localStorage.setItem(OFFLINE_CHANGES_KEY, 'true');
  } else {
    localStorage.removeItem(OFFLINE_CHANGES_KEY);
  }
};

// Get cached business info from local storage
const getCachedBusinessInfo = (): BusinessInformation | null => {
  const cached = localStorage.getItem(BUSINESS_INFO_CACHE_KEY);
  return cached ? JSON.parse(cached) : null;
};

// Set cached business info in local storage
const setCachedBusinessInfo = (businessInfo: BusinessInformation): void => {
  localStorage.setItem(BUSINESS_INFO_CACHE_KEY, JSON.stringify(businessInfo));
};

/**
 * Get business info from Supabase with offline support
 */
export const getBusinessInfoFromSupabase = async (userId: string): Promise<BusinessInformation | null> => {
  try {
    // If we're offline, return cached data
    if (isOffline()) {
      console.log("App is offline, using cached data");
      const cachedData = getCachedBusinessInfo();
      return cachedData;
    }

    // Get business info from Supabase
    const { data, error } = await supabase.rpc(
      'get_business_info', 
      { p_user_id: userId }
    );

    if (error) {
      console.error("Error fetching business info from Supabase:", error);
      
      // If there's an error but we have cached data, return that
      const cachedData = getCachedBusinessInfo();
      if (cachedData) {
        toast.warning("استخدام البيانات المخزنة مؤقتاً بسبب خطأ في الاتصال");
        return cachedData;
      }
      return null;
    }

    if (data && Object.keys(data).length > 0) {
      // Cache the data we received from the server
      setCachedBusinessInfo(data as BusinessInformation);
      setLastSyncedTimestamp(new Date().toISOString());
      setPendingOfflineChanges(false);
      return data as BusinessInformation;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Unexpected error fetching business info:", error);
    
    // If there's an exception but we have cached data, return that
    const cachedData = getCachedBusinessInfo();
    if (cachedData) {
      toast.warning("استخدام البيانات المخزنة مؤقتاً بسبب خطأ غير متوقع");
      return cachedData;
    }
    return null;
  }
};

/**
 * Save business info to Supabase with offline support
 */
export const saveBusinessInfoToSupabase = async (userId: string, businessInfo: BusinessInformation): Promise<boolean> => {
  try {
    // Always cache the latest data locally
    setCachedBusinessInfo(businessInfo);
    
    // If we're offline, mark that we have pending changes and return
    if (isOffline()) {
      setPendingOfflineChanges(true);
      toast.info("تم حفظ التغييرات محلياً، سيتم مزامنتها عند توفر الاتصال");
      return true;
    }

    // Save to Supabase
    const { data, error } = await supabase.rpc(
      'update_business_info',
      { 
        p_user_id: userId, 
        p_business_info: businessInfo 
      }
    );

    if (error) {
      console.error("Error saving business info to Supabase:", error);
      setPendingOfflineChanges(true);
      return false;
    }

    // Update last synced timestamp and clear pending changes flag
    setLastSyncedTimestamp(new Date().toISOString());
    setPendingOfflineChanges(false);
    return true;
  } catch (error) {
    console.error("Unexpected error saving business info:", error);
    setPendingOfflineChanges(true);
    return false;
  }
};

/**
 * Sync business info between local storage and Supabase
 */
export const syncBusinessInfo = async (userId: string): Promise<BusinessInformation | null> => {
  try {
    // If we're offline, can't sync
    if (isOffline()) {
      return getCachedBusinessInfo();
    }

    const cachedData = getCachedBusinessInfo();
    const lastSynced = getLastSyncedTimestamp();
    
    // If we have no cached data, just fetch from server
    if (!cachedData) {
      return getBusinessInfoFromSupabase(userId);
    }

    // Sync with server
    const { data, error } = await supabase.rpc(
      'sync_business_info',
      { 
        p_user_id: userId,
        p_local_data: cachedData,
        p_last_synced: lastSynced
      }
    );

    if (error) {
      console.error("Error syncing business info:", error);
      return cachedData;
    }

    if (data && typeof data === 'object') {
      const syncResult = data as {
        success: boolean;
        data: BusinessInformation;
        synced_at: string;
        source: 'local' | 'server';
      };

      if (syncResult.success) {
        setLastSyncedTimestamp(syncResult.synced_at);
        setPendingOfflineChanges(false);
        
        if (syncResult.source === 'server') {
          // Server data is newer, update our cache
          setCachedBusinessInfo(syncResult.data);
          toast.success("تم تحديث البيانات من السيرفر");
        }
        
        return syncResult.data;
      }
    }

    return cachedData;
  } catch (error) {
    console.error("Unexpected error during sync:", error);
    return getCachedBusinessInfo();
  }
};

/**
 * Setup periodic sync
 */
export const setupPeriodicSync = (userId: string, onSync?: (syncTime: Date) => void, interval = DEFAULT_SYNC_INTERVAL): () => void => {
  // Initial sync
  syncBusinessInfo(userId).then(result => {
    if (result) {
      onSync?.(new Date());
    }
  });
  
  // Setup interval
  const intervalId = setInterval(() => {
    if (!isOffline() && (hasPendingOfflineChanges() || userId)) {
      syncBusinessInfo(userId).then(result => {
        if (result) {
          onSync?.(new Date());
        }
      });
    }
  }, interval);
  
  // Return cleanup function
  return () => clearInterval(intervalId);
};

/**
 * Listen for online/offline events
 */
export const setupOnlineListener = (userId: string, onConnectionChange?: (online: boolean) => void): () => void => {
  const handleOnline = () => {
    toast.success("تم استعادة الاتصال بالإنترنت");
    onConnectionChange?.(true);
    
    if (hasPendingOfflineChanges()) {
      toast.info("جاري مزامنة التغييرات...");
      syncBusinessInfo(userId);
    }
  };

  const handleOffline = () => {
    toast.warning("انقطع الاتصال بالإنترنت، التغييرات ستحفظ محلياً");
    onConnectionChange?.(false);
  };

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  // Return cleanup function
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
};

// Make exports compatible with existing code
export const getBusinessInfo = getBusinessInfoFromSupabase;
export const saveBusinessInfo = saveBusinessInfoToSupabase;
