
import { useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams } from "@/utils/calculationUtils";

interface UseBusinessAutoSaveProps {
  businessInfo: BusinessInformation | null;
  isLoading: boolean;
  authLoading: boolean;
  lastSavedAt: Date | null;
  user: any;
  businessParams: BusinessParams;
  saveAllData: () => Promise<void>;
}

export const useBusinessAutoSave = ({
  businessInfo,
  isLoading,
  authLoading,
  lastSavedAt,
  user,
  businessParams,
  saveAllData
}: UseBusinessAutoSaveProps) => {
  useEffect(() => {
    if (businessInfo && !isLoading && !authLoading && user) {
      // If there have been changes and we haven't saved in the last 2 minutes
      const shouldAutoSave = lastSavedAt === null || 
        (new Date().getTime() - lastSavedAt.getTime() > 2 * 60 * 1000);
      
      if (shouldAutoSave) {
        saveAllData();
      }
    }
  }, [businessParams, user?.id]);
};
