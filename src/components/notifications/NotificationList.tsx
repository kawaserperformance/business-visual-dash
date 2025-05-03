
import React from "react";
import { Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useNotifications, Notification } from "@/contexts/NotificationContext";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { cn } from "@/lib/utils";

interface NotificationListProps {
  onClose?: () => void;
}

export const NotificationList: React.FC<NotificationListProps> = ({ onClose }) => {
  const { 
    notifications, 
    unreadCount, 
    markAllAsRead, 
    clearAllNotifications 
  } = useNotifications();

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ar-SA', { 
      day: 'numeric', 
      month: 'short',
      year: 'numeric', 
      hour: 'numeric', 
      minute: 'numeric' 
    }).format(date);
  };

  return (
    <div className="flex flex-col h-full" dir="rtl">
      <div className="flex items-center justify-between p-4">
        <div>
          <h3 className="text-lg font-semibold">الإشعارات</h3>
          {notifications.length > 0 && (
            <p className="text-xs text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} غير مقروءة` : 'جميع الإشعارات مقروءة'}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={markAllAsRead} 
              title="تحديد الكل كمقروء"
            >
              <Check className="h-4 w-4" />
            </Button>
          )}
          {notifications.length > 0 && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={clearAllNotifications} 
              title="حذف الكل"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      
      <Separator />
      
      <ScrollArea className="flex-1 max-h-[60vh]">
        {notifications.length > 0 ? (
          <div className="py-2">
            {notifications.map((notification) => (
              <NotificationItem 
                key={notification.id}
                notification={notification}
                formatDate={formatDate}
                onClose={onClose}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
            <p>لا توجد إشعارات</p>
          </div>
        )}
      </ScrollArea>
    </div>
  );
};
