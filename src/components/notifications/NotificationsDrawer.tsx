
import React, { useState } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { NotificationList } from "@/components/notifications/NotificationList";
import { useNotifications } from "@/contexts/NotificationContext";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

export const NotificationsDrawer: React.FC = () => {
  const { unreadCount } = useNotifications();
  const [open, setOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 640px)");

  // استخدام Drawer لعرض الإشعارات من أسفل الشاشة (مناسب للأجهزة المحمولة)
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button variant="ghost" className="relative p-2" aria-label="الإشعارات">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </DrawerTrigger>
      <DrawerContent className="p-0">
        <div className={cn(
          "max-h-[80vh] flex flex-col",
          isMobile ? "min-h-[60vh]" : "min-h-[40vh]"
        )}>
          <NotificationList onClose={() => setOpen(false)} />
        </div>
      </DrawerContent>
    </Drawer>
  );
};
