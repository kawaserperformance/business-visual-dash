
import React from "react";
import { 
  Info, CheckCircle, AlertTriangle, AlertCircle, 
  X, Check, Bell 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Notification, useNotifications } from "@/contexts/NotificationContext";
import { cn } from "@/lib/utils";

interface NotificationItemProps {
  notification: Notification;
  formatDate: (date: Date) => string;
  onClose?: () => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  formatDate,
  onClose
}) => {
  const { markAsRead, clearNotification } = useNotifications();

  const handleClick = () => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    if (onClose) {
      onClose();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearNotification(notification.id);
  };

  const handleMarkAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    markAsRead(notification.id);
  };

  const getIcon = () => {
    switch (notification.type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case "info":
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div
      className={cn(
        "flex gap-3 p-3 hover:bg-muted/50 cursor-pointer border-b border-border last:border-0",
        !notification.read && "bg-muted/30"
      )}
      onClick={handleClick}
    >
      <div className="shrink-0 mt-1">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h4 className={cn(
            "text-sm font-medium",
            !notification.read && "font-semibold"
          )}>
            {notification.title}
          </h4>
          <span className="text-[10px] text-muted-foreground shrink-0 mr-2">
            {formatDate(notification.timestamp)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-1 break-words">
          {notification.message}
        </p>
      </div>
      <div className="shrink-0 flex flex-col gap-1">
        {!notification.read && (
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6"
            onClick={handleMarkAsRead}
            title="تحديد كمقروء"
          >
            <Check className="h-3 w-3" />
          </Button>
        )}
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6"
          onClick={handleRemove}
          title="حذف"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};
