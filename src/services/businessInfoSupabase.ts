
import { supabase } from "@/integrations/supabase/client";
import { BusinessInformation } from "@/types/business-info";
import { toast } from "sonner";

// التحقق من وجود جدول business_info باستخدام الدالة الجديدة
export async function checkTableExists() {
  try {
    const { data, error } = await supabase
      .rpc('check_table_exists', { p_table_name: 'business_info' });
      
    return !error && data;
  } catch (error) {
    console.error("Error checking if table exists:", error);
    return false;
  }
}

// جلب بيانات النشاط التجاري من Supabase
export async function getBusinessInfo(userId: string) {
  try {
    // التحقق من وجود الجدول قبل الاستعلام
    const tableExists = await checkTableExists();
    
    // محاولة الحصول على البيانات من جدول user_data أولاً
    const { data: userData, error: userDataError } = await supabase
      .from('user_data')
      .select('data')
      .eq('user_id', userId)
      .eq('key', 'business_info')
      .maybeSingle();
    
    if (userData) {
      console.info("Business info found in user_data table");
      return userData.data as BusinessInformation;
    }
    
    // إذا لم يكن هناك بيانات في user_data، تحقق من جدول business_info إذا كان موجوداً
    if (tableExists) {
      const { data, error } = await supabase
        .from('business_info')
        .select('data')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) {
        console.error("Error fetching business info from Supabase:", error);
        return null;
      }

      if (!data) {
        console.info("No business info found for user:", userId);
        return null;
      }

      // ترحيل البيانات من business_info إلى user_data للمستقبل
      await migrateBusinessInfoToUserData(userId);

      return data.data as BusinessInformation;
    }

    console.info("Business info table does not exist yet");
    return null;
  } catch (error) {
    console.error("Error fetching business info from Supabase:", error);
    return null;
  }
}

// ترحيل البيانات من business_info إلى user_data
async function migrateBusinessInfoToUserData(userId: string) {
  try {
    const { data, error } = await supabase
      .rpc('migrate_business_info_to_user_data', { p_user_id: userId });
      
    if (data) {
      console.log("Successfully migrated business info to user_data");
    }
    return !error && data;
  } catch (error) {
    console.error("Error migrating business info data:", error);
    return false;
  }
}

// حفظ بيانات النشاط التجاري في Supabase
export async function saveBusinessInfo(userId: string, businessInfo: BusinessInformation) {
  try {
    // استخدم جدول user_data مباشرة
    const { error } = await supabase
      .from('user_data')
      .upsert({
        user_id: userId,
        key: 'business_info',
        data: businessInfo,
      }, {
        onConflict: 'user_id,key'
      });

    if (error) {
      console.error("Error saving business info to user_data:", error);
      // تخزين البيانات محلياً في حال فشل الحفظ على السيرفر
      localStorage.setItem(`business_info_${userId}`, JSON.stringify(businessInfo));
      throw error;
    }

    return true;
  } catch (error) {
    console.error("Error saving business info to Supabase:", error);
    return false;
  }
}

// مزامنة بيانات النشاط التجاري
export async function syncBusinessInfo(userId: string) {
  try {
    // التحقق من وجود بيانات محلية
    const localData = localStorage.getItem(`business_info_${userId}`);
    if (!localData) {
      return await getBusinessInfo(userId);
    }

    // محاولة حفظ البيانات المحلية على السيرفر
    const businessInfo = JSON.parse(localData) as BusinessInformation;
    const saveSucceeded = await saveBusinessInfo(userId, businessInfo);
    
    if (saveSucceeded) {
      // في حال نجاح الحفظ، جلب البيانات المحدثة من السيرفر
      return await getBusinessInfo(userId);
    }
    
    return businessInfo;
  } catch (error) {
    console.error("Error syncing business info:", error);
    
    // في حال فشل المزامنة، إرجاع البيانات المحلية
    const localData = localStorage.getItem(`business_info_${userId}`);
    return localData ? JSON.parse(localData) as BusinessInformation : null;
  }
}

// إعداد مزامنة دورية
export function setupPeriodicSync(userId: string, onSync: (syncTime: Date) => void) {
  const syncInterval = 5 * 60 * 1000; // 5 minutes
  const intervalId = setInterval(async () => {
    if (navigator.onLine) {
      const syncedData = await syncBusinessInfo(userId);
      if (syncedData) {
        onSync(new Date());
      }
    }
  }, syncInterval);

  return () => clearInterval(intervalId);
}

// إعداد مراقبة الاتصال بالإنترنت
export function setupOnlineListener(userId: string, onStatusChange: (online: boolean) => void) {
  const handleOnline = async () => {
    onStatusChange(true);
    await syncBusinessInfo(userId);
  };
  
  const handleOffline = () => {
    onStatusChange(false);
  };
  
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}
