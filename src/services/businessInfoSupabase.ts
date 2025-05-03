
import { BusinessInformation } from "@/types/business-info";
import { toast } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";

/**
 * Save business information to Supabase
 */
export const saveBusinessInfoToSupabase = async (info: BusinessInformation) => {
  try {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;
    
    if (!userId) {
      throw new Error("يجب تسجيل الدخول لحفظ البيانات");
    }
    
    // Use a raw query to bypass type checking since the business_info table 
    // isn't in the generated types yet
    const { error } = await supabase
      .from('business_info' as any)
      .upsert({ 
        user_id: userId,
        data: info
      } as any)
      .select();

    if (error) throw error;
    
    return {
      success: true,
      data: info
    };
  } catch (error: any) {
    console.error('Error saving business information to Supabase:', error);
    return {
      success: false,
      error: error.message || 'حدث خطأ أثناء حفظ البيانات'
    };
  }
};

/**
 * Get business information from Supabase
 */
export const getBusinessInfoFromSupabase = async () => {
  try {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;
    
    if (!userId) {
      throw new Error("يجب تسجيل الدخول لاسترجاع البيانات");
    }
    
    // Use a raw query to bypass type checking since the business_info table
    // isn't in the generated types yet
    const response = await supabase
      .from('business_info' as any)
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (response.error) throw response.error;
    
    // Safely access data with proper type handling
    const result = response.data as { data: BusinessInformation } | null;
    
    return {
      success: true,
      data: result ? result.data : null
    };
  } catch (error: any) {
    console.error('Error getting business information from Supabase:', error);
    return {
      success: false,
      error: error.message || 'حدث خطأ أثناء استرجاع البيانات',
      data: null
    };
  }
};

/**
 * Combined service to get business info from both sources
 * Prioritizes Supabase data, falls back to localStorage if not found
 */
export const getBusinessInfo = async () => {
  try {
    // First try to get from Supabase
    const supabaseResult = await getBusinessInfoFromSupabase();
    
    if (supabaseResult.success && supabaseResult.data) {
      return {
        success: true,
        data: supabaseResult.data,
        source: 'supabase'
      };
    }
    
    // Fall back to localStorage if no data in Supabase
    const localStorageKey = 'business_info_data';
    const infoJson = localStorage.getItem(localStorageKey);
    
    if (!infoJson) {
      return { 
        success: true, 
        data: null,
        source: null
      };
    }
    
    const localData = JSON.parse(infoJson);
    
    // If local data exists, also save it to Supabase for future use
    if (localData) {
      saveBusinessInfoToSupabase(localData).catch(console.error);
    }
    
    return {
      success: true,
      data: localData,
      source: 'localStorage'
    };
  } catch (error: any) {
    console.error('Error in getBusinessInfo:', error);
    return {
      success: false,
      error: error.message || 'حدث خطأ أثناء استرجاع البيانات',
      data: null,
      source: null
    };
  }
};

/**
 * Save business information to both Supabase and localStorage
 */
export const saveBusinessInfo = async (info: BusinessInformation) => {
  try {
    // Save to Supabase
    const supabaseResult = await saveBusinessInfoToSupabase(info);
    
    // Always save to localStorage as backup
    localStorage.setItem('business_info_data', JSON.stringify(info));
    
    if (!supabaseResult.success) {
      // If Supabase save failed but localStorage succeeded
      toast.warning('تم حفظ البيانات محلياً فقط، سيتم مزامنتها لاحقاً');
    }
    
    return {
      success: true,
      data: info
    };
  } catch (error: any) {
    console.error('Error in saveBusinessInfo:', error);
    return {
      success: false,
      error: error.message || 'حدث خطأ أثناء حفظ البيانات'
    };
  }
};
