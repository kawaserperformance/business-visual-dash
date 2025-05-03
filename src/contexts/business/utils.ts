
import { BusinessInformation } from "@/types/business-info";
import { logActivity } from '@/services/activityService';

/**
 * Generate data relationships map
 */
export const getDataRelationships = (): Record<string, string[]> => {
  const relationships: Record<string, string[]> = {
    'basicInfo': ['financialPlan', 'marketInfo', 'businessRules'],
    'financialPlan': ['productsServices', 'marketingStrategy', 'businessRules'],
    'productsServices': ['financialPlan', 'marketingStrategy', 'businessRules'],
    'marketInfo': ['marketingStrategy', 'productsServices', 'businessRules'],
    'marketingStrategy': ['financialPlan', 'businessRules'],
    'businessRules': ['basicInfo', 'financialPlan', 'productsServices', 'marketInfo', 'marketingStrategy'],
  };
  
  return relationships;
};

/**
 * Log business info update activity
 */
export const logBusinessInfoUpdate = async (field: keyof BusinessInformation) => {
  // Map field to Arabic title
  const activityTitle = {
    basicInfo: 'المعلومات الأساسية',
    productsServices: 'المنتجات والخدمات',
    marketInfo: 'معلومات السوق',
    financialPlan: 'الخطة المالية',
    marketingStrategy: 'استراتيجية التسويق',
  }[field] || field;
  
  try {
    await logActivity({
      action_type: 'business_info_updated',
      title: `تحديث ${activityTitle}`,
      description: `تم تحديث بيانات ${activityTitle}`,
      related_data: { field, updatedAt: new Date().toISOString() }
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
    // Continue execution even if logging fails
  }
};

/**
 * Log business data save activity
 */
export const logBusinessDataSave = async (isOnline: boolean) => {
  try {
    await logActivity({
      action_type: 'business_data_saved',
      title: 'حفظ بيانات النشاط',
      description: 'تم حفظ جميع بيانات النشاط التجاري',
      related_data: { 
        savedAt: new Date().toISOString(),
        hasPendingChanges: !isOnline
      }
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
    // Continue execution even if logging fails
  }
};
