
import { BusinessInformation } from "@/types/business-info";

export interface BusinessSyncState {
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
}

export interface BusinessSyncContextType extends BusinessSyncState {
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => any;
  setHasPendingChanges: (hasPendingChanges: boolean) => void;
}

export interface BusinessSyncProviderProps {
  children: React.ReactNode;
  businessInfo: BusinessInformation | null;
  setBusinessInfo: (info: BusinessInformation) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  initializeDefaultBusinessInfo: () => BusinessInformation;
}
