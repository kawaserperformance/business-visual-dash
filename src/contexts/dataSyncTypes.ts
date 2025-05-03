
// أنواع البيانات والثوابت الخاصة بمزامنة البيانات
export interface DataSyncContextType {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncedAt: Date | null;
  hasPendingChanges: boolean;
  syncData: <T>(key: string, data: T) => Promise<boolean>;
  getData: <T>(key: string, defaultValue?: T) => Promise<T | null>;
  triggerSync: () => Promise<void>;
}

// فترة المزامنة الافتراضية بالميللي ثانية (5 دقائق)
export const DEFAULT_SYNC_INTERVAL = 5 * 60 * 1000;
