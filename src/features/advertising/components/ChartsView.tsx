
import React, { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Platform } from "../types/budget-plan";

const COLORS = ["#8B5CF6", "#06B6D4", "#10B981", "#F59E0B", "#EC4899"];

interface ChartsViewProps {
  platforms: Platform[];
  totalBudget: number;
}

export const ChartsView: React.FC<ChartsViewProps> = ({
  platforms,
  totalBudget
}) => {
  const selectedPlatforms = useMemo(
    () => platforms.filter((p) => p.isSelected),
    [platforms]
  );

  const platformChartData = useMemo(() => {
    return selectedPlatforms.map((platform) => ({
      name: platform.name,
      value: platform.budget,
    }));
  }, [selectedPlatforms]);

  const funnelChartData = useMemo(() => {
    return [
      {
        name: "TOFU",
        label: "مرحلة الوعي",
        value: selectedPlatforms.reduce(
          (sum, platform) => sum + platform.funnelStages.tofu.budget,
          0
        ),
      },
      {
        name: "MOFU",
        label: "مرحلة الاهتمام",
        value: selectedPlatforms.reduce(
          (sum, platform) => sum + platform.funnelStages.mofu.budget,
          0
        ),
      },
      {
        name: "BOFU",
        label: "مرحلة التحويل",
        value: selectedPlatforms.reduce(
          (sum, platform) => sum + platform.funnelStages.bofu.budget,
          0
        ),
      },
    ];
  }, [selectedPlatforms]);

  const platformComparisonData = useMemo(() => {
    return selectedPlatforms.map((platform) => ({
      name: platform.name,
      TOFU: platform.funnelStages.tofu.budget,
      MOFU: platform.funnelStages.mofu.budget,
      BOFU: platform.funnelStages.bofu.budget,
    }));
  }, [selectedPlatforms]);

  if (selectedPlatforms.length === 0) {
    return (
      <div className="text-center p-6">
        <p>قم باختيار منصة واحدة على الأقل لعرض الرسوم البيانية</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>توزيع الميزانية عبر المنصات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({
                      cx,
                      cy,
                      midAngle,
                      innerRadius,
                      outerRadius,
                      percent,
                      name,
                    }) => {
                      const RADIAN = Math.PI / 180;
                      const radius =
                        innerRadius + (outerRadius - innerRadius) * 0.5;
                      const x = cx + radius * Math.cos(-midAngle * RADIAN);
                      const y = cy + radius * Math.sin(-midAngle * RADIAN);

                      return (
                        <text
                          x={x}
                          y={y}
                          fill="#fff"
                          textAnchor={x > cx ? "start" : "end"}
                          dominantBaseline="central"
                        >
                          {`${name} (${(percent * 100).toFixed(0)}%)`}
                        </text>
                      );
                    }}
                  >
                    {platformChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>توزيع الميزانية عبر مراحل القمع التسويقي</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={funnelChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="label"
                    label={({
                      cx,
                      cy,
                      midAngle,
                      innerRadius,
                      outerRadius,
                      percent,
                      name,
                    }) => {
                      const RADIAN = Math.PI / 180;
                      const radius =
                        innerRadius + (outerRadius - innerRadius) * 0.5;
                      const x = cx + radius * Math.cos(-midAngle * RADIAN);
                      const y = cy + radius * Math.sin(-midAngle * RADIAN);

                      return (
                        <text
                          x={x}
                          y={y}
                          fill="#fff"
                          textAnchor={x > cx ? "start" : "end"}
                          dominantBaseline="central"
                        >
                          {`${name} (${(percent * 100).toFixed(0)}%)`}
                        </text>
                      );
                    }}
                  >
                    {funnelChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          index === 0
                            ? "#8B5CF6"
                            : index === 1
                            ? "#10B981"
                            : "#F59E0B"
                        }
                      />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>مقارنة توزيع الميزانية حسب المنصة ومرحلة القمع</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={platformComparisonData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value.toFixed(2)}`} />
                <Legend />
                <Bar
                  name="مرحلة الوعي"
                  dataKey="TOFU"
                  stackId="a"
                  fill="#8B5CF6"
                />
                <Bar
                  name="مرحلة الاهتمام"
                  dataKey="MOFU"
                  stackId="a"
                  fill="#10B981"
                />
                <Bar
                  name="مرحلة التحويل"
                  dataKey="BOFU"
                  stackId="a"
                  fill="#F59E0B"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
