
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { storePendingChangesState, storeLastSyncTime, getLocalStorageKey } from "./dataSyncUtils";

/**
 * مزامنة البيانات مع Supabase
 */
export async function syncDataToSupabase<T>(
  userId: string | undefined, 
  key: string, 
  data: T,
  isOnline: boolean
): Promise<boolean> {
  try {
    // دائمًا احفظ في التخزين المحلي
    localStorage.setItem(getLocalStorageKey(key), JSON.stringify(data));
    
    // إذا كان وضع عدم الاتصال أو لا يوجد مستخدم، ضع علامة كمعلق وعُد
    if (!isOnline || !userId) {
      storePendingChangesState(true);
      return true;
    }
    
    // محاولة الحفظ في Supabase user_data
    const { error } = await supabase
      .from('user_data')
      .upsert({
        user_id: userId,
        key,
        data,
      }, {
        onConflict: 'user_id,key'
      });
      
    if (error) {
      console.error('خطأ في حفظ البيانات في Supabase:', error);
      storePendingChangesState(true);
      return true; // نجح محليًا
    }
    
    // تحديث وقت آخر مزامنة
    const now = new Date();
    storeLastSyncTime(now);
    return true;
  } catch (error) {
    console.error('خطأ في عملية مزامنة البيانات:', error);
    storePendingChangesState(true);
    return false;
  }
}

/**
 * الحصول على البيانات من التخزين المحلي أو Supabase
 */
export async function getDataFromStorage<T>(
  userId: string | undefined, 
  key: string, 
  defaultValue: T | null = null,
  isOnline: boolean
): Promise<T | null> {
  try {
    // دائمًا اختبر التخزين المحلي أولاً
    const localData = localStorage.getItem(getLocalStorageKey(key));
    if (localData) {
      return JSON.parse(localData);
    }
    
    // إذا كان وضع عدم الاتصال أو لا يوجد مستخدم، أعد القيمة الافتراضية أو null
    if (!isOnline || !userId) {
      return defaultValue;
    }
    
    // محاولة الجلب من user_data
    const { data, error } = await supabase
      .from('user_data')
      .select('data')
      .eq('user_id', userId)
      .eq('key', key)
      .maybeSingle();
      
    if (error) {
      console.error('خطأ في جلب البيانات من Supabase:', error);
      return defaultValue;
    }
    
    if (data) {
      // تخزين مؤقت في التخزين المحلي
      localStorage.setItem(getLocalStorageKey(key), JSON.stringify(data.data));
      return data.data;
    }
    
    return defaultValue;
  } catch (error) {
    console.error('خطأ في جلب البيانات:', error);
    return defaultValue;
  }
}

/**
 * مزامنة جميع التغييرات المعلقة
 */
export async function syncAllPendingChanges(
  userId: string | undefined,
  isOnline: boolean
): Promise<boolean> {
  if (!isOnline || !userId) return false;
  
  try {
    // الحصول على جميع المفاتيح من localStorage التي تبدأ بـ 'data_'
    const keys = Object.keys(localStorage).filter(key => key.startsWith('data_'));
    let allSuccess = true;
    let syncCount = 0;
    
    // أيضًا تحقق من وجود البيانات القديمة في business_info_userId
    const businessInfoKey = `business_info_${userId}`;
    const businessInfoData = localStorage.getItem(businessInfoKey);
    if (businessInfoData) {
      try {
        const parsedData = JSON.parse(businessInfoData);
        
        // الحفظ في user_data
        const { error } = await supabase
          .from('user_data')
          .upsert({
            user_id: userId,
            key: 'business_info',
            data: parsedData
          }, {
            onConflict: 'user_id,key'
          });
          
        if (!error) {
          syncCount++;
        } else {
          console.error(`خطأ في مزامنة ${businessInfoKey} إلى Supabase:`, error);
          allSuccess = false;
        }
      } catch (parseError) {
        console.error(`خطأ في تحليل ${businessInfoKey}:`, parseError);
      }
    }
    
    // مزامنة البيانات القياسية من التنسيق الجديد
    for (const fullKey of keys) {
      const key = fullKey.replace('data_', '');
      const data = localStorage.getItem(fullKey);
      
      if (data) {
        try {
          const parsedData = JSON.parse(data);
          
          // الحفظ في Supabase
          const { error } = await supabase
            .from('user_data')
            .upsert({
              user_id: userId,
              key,
              data: parsedData
            }, {
              onConflict: 'user_id,key'
            });
            
          if (error) {
            console.error(`خطأ في مزامنة ${key} إلى Supabase:`, error);
            allSuccess = false;
          } else {
            syncCount++;
          }
        } catch (parseError) {
          console.error(`خطأ في تحليل ${fullKey}:`, parseError);
          allSuccess = false;
        }
      }
    }
    
    // تحديث حالة المزامنة
    const now = new Date();
    storeLastSyncTime(now);
    
    if (allSuccess) {
      storePendingChangesState(false);
      
      if (syncCount > 0) {
        toast.success(`تمت مزامنة البيانات بنجاح (${syncCount} عنصر)`);
      } else {
        toast.success('جميع البيانات متزامنة');
      }
    } else {
      toast.warning('تمت مزامنة بعض البيانات، ولكن واجهتنا مشاكل مع البعض الآخر');
    }
    
    return allSuccess;
  } catch (error) {
    console.error('خطأ في مزامنة التغييرات المعلقة:', error);
    toast.error('فشلت عملية المزامنة، سيتم المحاولة لاحقاً');
    return false;
  }
}
