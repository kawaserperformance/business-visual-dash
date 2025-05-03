
import React from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

interface ActivityItem {
  title: string;
  description: string;
  timeAgo: string;
}

export function RecentActivity() {
  const activities: ActivityItem[] = [
    {
      title: "تحليل نقطة التعادل",
      description: "تم تحديث بيانات المشروع",
      timeAgo: "منذ 3 ساعات"
    },
    {
      title: "تخطيط الميزانية الإعلانية",
      description: "تم إنشاء سيناريو جديد",
      timeAgo: "منذ يوم واحد"
    },
    {
      title: "تحليل التكاليف",
      description: "تم تصدير التقرير الشهري",
      timeAgo: "منذ 3 أيام"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>النشاط الأخير</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-2">
              <div className="space-y-1">
                <p className="font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
              <div className="text-sm text-muted-foreground">{activity.timeAgo}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
