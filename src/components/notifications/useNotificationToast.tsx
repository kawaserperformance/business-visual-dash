
import { useEffect } from "react";
import { toast } from "@/components/ui/sonner";
import { Notification, useNotifications } from "@/contexts/NotificationContext";

// هذا الهوك سيراقب الإشعارات الجديدة ويعرض toast للإشعارات غير المقروءة
export const useNotificationToast = () => {
  const { notifications } = useNotifications();
  
  // عرض toast للإشعارات غير المقروءة الجديدة
  useEffect(() => {
    const unreadNotifications = notifications.filter(notification => !notification.read);
    
    // نأخذ آخر إشعار غير مقروء (أحدث إضافة) ونعرض toast له
    if (unreadNotifications.length > 0) {
      const latestNotification = unreadNotifications[0]; // نفترض أن الإشعارات مرتبة من الأحدث إلى الأقدم
      
      // عرض إشعار toast واحد فقط عند إضافة إشعار جديد
      // نستخدم ID الإشعار كمفتاح فريد لمنع تكرار نفس الإشعار
      toast(latestNotification.title, {
        description: latestNotification.message,
        id: latestNotification.id,
        duration: 5000
      });
    }
  }, [notifications.length]); // نراقب فقط طول المصفوفة لمعرفة إذا تمت إضافة إشعار جديد
};
