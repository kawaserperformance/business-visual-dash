
import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { NotificationList } from "@/components/notifications/NotificationList";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { useNotifications } from "@/contexts/NotificationContext";
import { cn } from "@/lib/utils";

interface NotificationCenterProps {
  variant?: "popover" | "sheet";
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({ 
  variant = "popover" 
}) => {
  const { unreadCount } = useNotifications();

  // استخدام Sheet لعرض طبقة جانبية كاملة للإشعارات (مناسبة للأجهزة المحمولة)
  if (variant === "sheet") {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" className="relative p-2" aria-label="الإشعارات">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-full sm:w-96 p-0">
          <NotificationList />
        </SheetContent>
      </Sheet>
    );
  }

  // استخدام NotificationBell للعرض كزر مع قائمة منبثقة (الافتراضي)
  return <NotificationBell />;
};
