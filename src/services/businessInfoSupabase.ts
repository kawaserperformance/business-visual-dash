
import { supabase } from "@/integrations/supabase/client";
import { BusinessInformation } from "@/types/business-info";
import { getCurrentUser } from "@/services/authService";

/**
 * Save business information to Supabase for the current user
 */
export const saveBusinessInfoToSupabase = async (data: BusinessInformation) => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "User not authenticated" };
    }

    // Using any type to bypass TypeScript's type checking for RPC functions
    const { data: result, error } = await supabase
      .rpc('upsert_business_info', {
        p_data: data as Record<string, any>,
        p_user_id: user.id as string
      } as any);

    if (error) {
      console.error("Error saving business information to Supabase:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data: result };
  } catch (error: any) {
    console.error("Error saving business data:", error);
    return { success: false, error: error.message || "Unknown error occurred" };
  }
};

/**
 * Get business information from Supabase for the current user
 */
export const getBusinessInfoFromSupabase = async () => {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "User not authenticated" };
    }

    // Using any type to bypass TypeScript's type checking for RPC functions
    const { data, error } = await supabase
      .rpc('get_business_info', {
        p_user_id: user.id as string
      } as any);

    if (error) {
      console.error("Error getting business information from Supabase:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error: any) {
    console.error("Error getting business data:", error);
    return { success: false, error: error.message || "Unknown error occurred" };
  }
};

/**
 * Get business information either from Supabase or local storage
 */
export const getBusinessInfo = async () => {
  try {
    const result = await getBusinessInfoFromSupabase();
    return result;
  } catch (error) {
    console.error("Error retrieving business information:", error);
    return { success: false, error: "Failed to retrieve business information" };
  }
};

/**
 * Save business information to Supabase or local storage
 */
export const saveBusinessInfo = async (data: BusinessInformation) => {
  try {
    const result = await saveBusinessInfoToSupabase(data);
    return result;
  } catch (error) {
    console.error("Error saving business information:", error);
    return { success: false, error: "Failed to save business information" };
  }
};
