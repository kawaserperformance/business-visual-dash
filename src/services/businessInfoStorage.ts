
import { BusinessInformation } from "@/types/business-info";
import { toast } from "@/components/ui/sonner";

// Local storage key
const BUSINESS_INFO_KEY = 'business_info_data';

// Interface for storage service responses
interface StorageResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Save business information to local storage
 */
export const saveBusinessInfo = (info: BusinessInformation): StorageResponse<BusinessInformation> => {
  try {
    localStorage.setItem(BUSINESS_INFO_KEY, JSON.stringify(info));
    return {
      success: true,
      data: info
    };
  } catch (error) {
    console.error('Error saving business information:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء حفظ البيانات'
    };
  }
};

/**
 * Get business information from local storage
 */
export const getBusinessInfo = (): StorageResponse<BusinessInformation | null> => {
  try {
    const infoJson = localStorage.getItem(BUSINESS_INFO_KEY);
    if (!infoJson) return { success: true, data: null };
    
    const info = JSON.parse(infoJson);
    return {
      success: true,
      data: info
    };
  } catch (error) {
    console.error('Error getting business information:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء استرجاع البيانات',
      data: null
    };
  }
};
