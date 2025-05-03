
import React from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

interface StatItem {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export function QuickStats() {
  const stats: StatItem[] = [
    {
      title: "إجمالي المبيعات (الشهر الحالي)",
      value: "١٢٣,٤٥٦ ر.س",
      change: "زيادة بنسبة ١٥٪ عن الشهر السابق",
      isPositive: true
    },
    {
      title: "متوسط تكلفة الاستحواذ",
      value: "٧٥ ر.س",
      change: "انخفاض بنسبة ٨٪ عن الشهر السابق",
      isPositive: true
    },
    {
      title: "العائد على الاستثمار الإعلاني",
      value: "٣,٢x",
      change: "زيادة بنسبة ١٢٪ عن الشهر السابق",
      isPositive: true
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">{stat.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className={`text-xs ${stat.isPositive ? 'text-green-500' : 'text-red-500'} flex items-center mt-1`}>
              <span className="inline-block mr-1">{stat.isPositive ? '▲' : '▼'}</span> {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
