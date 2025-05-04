
import { useEffect, useState } from 'react';
import { getBusinessInfo, syncBusinessInfo, setupPeriodicSync, setupOnlineListener } from "@/services/businessInfoSupabase";
import { toast } from "sonner";
import { BusinessParams } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { useAuth } from "@/contexts/AuthContext";

interface BusinessInfoResponse {
  success: boolean;
  data?: BusinessInformation | null;
  error?: string;
}

export const useLoadBusinessData = (
  isLoading: boolean,
  setIsOnline: (online: boolean) => void,
  hasPendingChanges: boolean,
  setHasPendingChanges: (pending: boolean) => void,
  setIsLoading: (loading: boolean) => void,
  businessInfo: BusinessInformation | null,
  updateBusinessParams: (params: Partial<BusinessParams>) => void,
  initializeDefaultBusinessInfo: () => void,
  setBusinessInfo: (info: BusinessInformation) => void
) => {
  const { user } = useAuth();
  const [syncTimeoutId, setSyncTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  
  // استخدام البيانات المحلية إذا لم يتم العثور على بيانات على السيرفر
  const getLocalBusinessInfo = (userId: string): BusinessInformation | null => {
    try {
      const localData = localStorage.getItem(`business_info_${userId}`);
      if (localData) {
        return JSON.parse(localData);
      }
    } catch (error) {
      console.error("Error reading local business info:", error);
    }
    return null;
  };
  
  // دالة لتحديث البيانات من السيرفر أو المصادر المحلية
  const refreshData = async () => {
    try {
      setIsLoading(true);
      
      if (!user) {
        console.log("No authenticated user, using default data");
        if (!businessInfo) {
          initializeDefaultBusinessInfo();
        }
        setIsLoading(false);
        return;
      }
      
      // محاولة جلب البيانات من السيرفر
      const serverData = await getBusinessInfo(user.id);
      
      // استخدام البيانات المحلية إذا لم يتم العثور على بيانات على السيرفر
      const finalData = serverData || getLocalBusinessInfo(user.id);
      
      // إنشاء كائن استجابة مناسب
      const response: BusinessInfoResponse = {
        success: !!finalData,
        data: finalData
      };
      
      if (response.success && response.data) {
        setBusinessInfo(response.data);
        
        // مزامنة معلمات العمل مع البيانات المحملة
        const financialPlan = response.data.financialPlan;
        const marketingStrategy = response.data.marketingStrategy;
        const productsServices = response.data.productsServices;
        
        updateBusinessParams({
          monthlyUnits: financialPlan.monthlyUnits || 1000,
          unitDirectCost: productsServices.averageUnitCost || 3500,
          monthlyFixedCost: financialPlan.monthlyFixedCost || 60000,
          profitMarginPercent: productsServices.averageProfitMargin || 30,
          variableCostPercent: financialPlan.monthlyVariableCostPercent || 10,
          marketingCosts: {
            marketingBudget: marketingStrategy?.marketingBudget || 120000,
            advertisingCostPercent: marketingStrategy?.advertisingCostPercent || 10,
            advertisingTaxRate: 0.14,
            contentProductionCost: marketingStrategy?.contentProductionCost || 15000,
            influencerCost: marketingStrategy?.influencerMarketingCost || 30000,
            marketingTeamCost: marketingStrategy?.marketingTeamCost || 25000,
          }
        });
        
        setLastSyncedAt(new Date());
        setHasPendingChanges(false);
        
        toast.success("تم تحميل البيانات", {
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      } else if (!businessInfo) {
        // تهيئة البيانات الافتراضية إذا لم يتم العثور على بيانات ولم يكن لدينا بيانات حالية
        initializeDefaultBusinessInfo();
        toast.info("تم تهيئة البيانات الافتراضية", {
          description: "لم نتمكن من العثور على بيانات محفوظة"
        });
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      toast.error("خطأ في تحميل البيانات", {
          description: "لم نتمكن من تحميل البيانات المحفوظة."
      });
      
      // تهيئة البيانات الافتراضية في حال حدوث خطأ
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  };

  // إعداد مزامنة البيانات عند تغير المستخدم
  useEffect(() => {
    if (user) {
      // إعداد مزامنة دورية
      const stopPeriodicSync = setupPeriodicSync(user.id, (newSyncTime) => {
        setLastSyncedAt(newSyncTime);
        setHasPendingChanges(false);
      });
      
      // إعداد مراقب الاتصال بالإنترنت/عدم الاتصال
      const stopOnlineListener = setupOnlineListener(user.id, (online) => {
        setIsOnline(online);
        if (online && hasPendingChanges) {
          triggerSync();
        }
      });
      
      // تحميل البيانات الأولي
      refreshData();
      
      return () => {
        stopPeriodicSync();
        stopOnlineListener();
        
        // إلغاء أي مؤقت مزامنة معلق
        if (syncTimeoutId) {
          clearTimeout(syncTimeoutId);
        }
      };
    } else {
      // تحميل البيانات على التركيب الأولي حتى لو لم يكن هناك مستخدم
      refreshData();
    }
  }, [user?.id]);

  // دالة لتشغيل مزامنة يدوية مع مهلة
  const triggerSync = () => {
    if (syncTimeoutId) {
      clearTimeout(syncTimeoutId);
    }
    
    if (user) {
      const timeoutId = setTimeout(async () => {
        const syncedData = await syncBusinessInfo(user.id);
        if (syncedData) {
          setBusinessInfo(syncedData);
          setLastSyncedAt(new Date());
          setHasPendingChanges(false);
        }
      }, 500); // مهلة لمدة 500 مللي ثانية
      
      setSyncTimeoutId(timeoutId);
    }
  };

  return { refreshData, triggerSync, lastSyncedAt };
};
