
import React from "react";
import { DashboardIntro } from "@/components/dashboard/DashboardIntro";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { QuickAccessTools } from "@/components/dashboard/QuickAccessTools";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { QuickStats } from "@/components/dashboard/QuickStats";

export default function Index() {
  return (
    <div dir="rtl" className="space-y-6">
      <DashboardIntro 
        title="لوحة القيادة" 
        subtitle="مرحباً بك في لوحة تحليل الأعمال، استخدم الأدوات المتاحة لتحسين أداء عملك واتخاذ قرارات مدروسة"
      />
      <HeroBanner />
      <QuickAccessTools />
      <RecentActivity />
      <QuickStats />
    </div>
  );
}
