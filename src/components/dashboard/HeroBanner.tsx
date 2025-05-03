
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-lg border bg-gradient-to-r from-primary/10 to-purple-500/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">تحليل شامل لأعمالك</h3>
          <p className="text-muted-foreground">
            استكشف أدواتنا المتنوعة لتحليل نقطة التعادل، تحليل التكاليف، تخطيط الميزانيات الإعلانية
            وتحليل الأداء التسويقي لتحقيق أقصى استفادة من استثماراتك.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/guided-input">ابدأ التحليل الآن</Link>
            </Button>
            <Button variant="outline">استكشف الأدوات</Button>
          </div>
        </div>
        <div className="hidden md:flex items-center justify-center">
          <img
            src="/business_analytics.jpg"
            alt="تحليل الأعمال"
            className="max-h-60 object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
