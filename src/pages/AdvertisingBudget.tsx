import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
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
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { toast } from "@/components/ui/sonner";
import { Pencil, Save, GitCompare, ChartPie, Calculator } from "lucide-react";

interface BudgetRow {
  id: string;
  objective: string;
  budget: number;
  percentage: number;
  costPerResult: number;
  results: number;
  cpm: number;
  impressions: number;
  isActive: boolean;
}

type ResultMetrics = {
  expectedSales: number;
  openDeals: number;
  sql: number;
  mql: number;
  spendingPercentage: number;
  conversionValue: number;
  sqlConversion: number;
  mqlConversion: number;
}

export default function AdvertisingBudget() {
  const [totalBudget, setTotalBudget] = useState<number>(300000);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(totalBudget);
  const [scenarios, setScenarios] = useState<{name: string, budget: number, rows: BudgetRow[]}[]>([]);
  const [currentScenario, setCurrentScenario] = useState<string>("Default");
  
  const [budgetRows, setBudgetRows] = useState<BudgetRow[]>([
    {
      id: "1",
      objective: "الوعي بالعلامة التجارية",
      budget: 30000,
      percentage: 10,
      costPerResult: 0.01,
      results: 3000000,
      cpm: 4,
      impressions: 7500000,
      isActive: true,
    },
    {
      id: "2",
      objective: "تفاعل",
      budget: 30000,
      percentage: 10,
      costPerResult: 0.01,
      results: 3000000,
      cpm: 5,
      impressions: 6000000,
      isActive: true,
    },
    {
      id: "3",
      objective: "رسائل",
      budget: 120000,
      percentage: 40,
      costPerResult: 15,
      results: 8000,
      cpm: 12,
      impressions: 10000000,
      isActive: true,
    },
    {
      id: "4",
      objective: "Leads",
      budget: 120000,
      percentage: 40,
      costPerResult: 80,
      results: 1500,
      cpm: 5,
      impressions: 24000000,
      isActive: true,
    },
  ]);

  const [totalResults, setTotalResults] = useState<ResultMetrics>({
    expectedSales: 9936000,
    openDeals: 276,
    sql: 1380,
    mql: 2300,
    spendingPercentage: 0.03,
    conversionValue: 36000,
    sqlConversion: 0.2,
    mqlConversion: 0.6,
  });

  // Calculate derived values
  useEffect(() => {
    // Recalculate budget distribution
    let newRows = [...budgetRows];
    let activeTotal = 0;
    let totalImpressions = 0;
    
    // Calculate active budget total
    newRows.forEach(row => {
      if (row.isActive) {
        activeTotal += row.budget;
      }
    });
    
    // Adjust percentages and recalculate results
    newRows = newRows.map(row => {
      if (!row.isActive) return row;
      
      const percentage = activeTotal > 0 ? (row.budget / activeTotal * 100) : 0;
      const results = row.costPerResult > 0 ? row.budget / row.costPerResult : 0;
      const impressions = row.cpm > 0 ? (row.budget / row.cpm) * 1000 : 0;
      
      totalImpressions += impressions;
      
      return {
        ...row,
        percentage: Math.round(percentage),
        results,
        impressions
      };
    });
    
    setBudgetRows(newRows);
    
    // Update total results metrics based on new budget
    const budgetRatio = totalBudget / 300000; // Ratio compared to baseline
    setTotalResults(prev => ({
      ...prev,
      expectedSales: Math.round(9936000 * budgetRatio),
      openDeals: Math.round(276 * budgetRatio),
      sql: Math.round(1380 * budgetRatio),
      mql: Math.round(2300 * budgetRatio),
      spendingPercentage: prev.spendingPercentage
    }));
  }, [totalBudget, budgetRows]);

  // Handle budget change for a specific row
  const handleBudgetChange = (id: string, value: number) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        return { ...row, budget: value };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Handle CPM change
  const handleCPMChange = (id: string, value: number) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        const impressions = value > 0 ? (row.budget / value) * 1000 : 0;
        return { ...row, cpm: value, impressions };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Handle cost per result change
  const handleCostPerResultChange = (id: string, value: number) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        const results = value > 0 ? row.budget / value : 0;
        return { ...row, costPerResult: value, results };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Toggle row active state
  const toggleRowActive = (id: string) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        return { ...row, isActive: !row.isActive };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Save current scenario
  const saveScenario = () => {
    const scenarioName = prompt("أدخل اسم السيناريو", currentScenario);
    if (!scenarioName) return;
    
    const newScenario = {
      name: scenarioName,
      budget: totalBudget,
      rows: [...budgetRows]
    };
    
    // Check if scenario with this name exists
    const existingIndex = scenarios.findIndex(s => s.name === scenarioName);
    if (existingIndex >= 0) {
      // Replace existing scenario
      const newScenarios = [...scenarios];
      newScenarios[existingIndex] = newScenario;
      setScenarios(newScenarios);
    } else {
      // Add new scenario
      setScenarios([...scenarios, newScenario]);
    }
    
    setCurrentScenario(scenarioName);
    toast.success("تم حفظ السيناريو بنجاح");
  };

  // Load a saved scenario
  const loadScenario = (name: string) => {
    const scenario = scenarios.find(s => s.name === name);
    if (scenario) {
      setTotalBudget(scenario.budget);
      setBudgetRows(scenario.rows);
      setCurrentScenario(name);
      toast.success(`تم تحميل سيناريو "${name}" بنجاح`);
    }
  };

  // Generate chart data for budget distribution
  const getBudgetChartData = () => {
    return budgetRows
      .filter(row => row.isActive)
      .map(row => ({
        name: row.objective,
        value: row.budget
      }));
  };

  // Generate projection data for different budget levels
  const getProjectionData = () => {
    const baselineSales = 9936000;
    const baselineBudget = 300000;
    
    return [
      { budget: baselineBudget * 0.5, sales: baselineSales * 0.4 },
      { budget: baselineBudget * 0.75, sales: baselineSales * 0.7 },
      { budget: baselineBudget, sales: baselineSales },
      { budget: baselineBudget * 1.25, sales: baselineSales * 1.2 },
      { budget: baselineBudget * 1.5, sales: baselineSales * 1.35 }
    ];
  };

  // Insights based on current data
  const getInsights = () => {
    const insights = [];
    
    // Check budget distribution
    const highestBudgetRow = [...budgetRows]
      .filter(row => row.isActive)
      .sort((a, b) => b.budget - a.budget)[0];
      
    if (highestBudgetRow && highestBudgetRow.percentage > 50) {
      insights.push(`${highestBudgetRow.percentage}% من الميزانية مخصصة للهدف "${highestBudgetRow.objective}". قد ترغب في توزيع أكثر توازناً.`);
    }
    
    // Check CPM efficiency
    const highCpmRows = budgetRows.filter(row => row.isActive && row.cpm > 10);
    if (highCpmRows.length > 0) {
      insights.push("بعض أهدافك لديها تكلفة ظهور مرتفعة. قد ترغب في تحسين استهداف هذه الحملات.");
    }
    
    // Check lead costs
    const leadRow = budgetRows.find(row => row.objective === "Leads" && row.isActive);
    if (leadRow && leadRow.costPerResult > 60) {
      insights.push("تكلفة الحصول على العملاء المحتملين مرتفعة. فكر في تحسين صفحات الهبوط أو الاستهداف.");
    }

    // Budget recommendation
    const salesRatio = totalResults.expectedSales > 0 ? (totalBudget / totalResults.expectedSales) : 0;
    if (salesRatio < 0.02) {
      insights.push("نسبة الإنفاق من المبيعات منخفضة. قد ترغب في زيادة الميزانية لتحقيق نمو أكبر.");
    } else if (salesRatio > 0.05) {
      insights.push("نسبة الإنفاق من المبيعات مرتفعة. فكر في كيفية تحسين كفاءة الحملات.");
    }

    return insights.length ? insights : ["بناءً على البيانات الحالية، يبدو أن توزيع الميزانية الخاص بك متوازن. استمر في مراقبة الأداء وإجراء تعديلات عند الحاجة."];
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold tracking-tight">تخطيط الميزانية الإعلانية</h2>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? <Save className="ml-2" size={16} /> : <Pencil className="ml-2" size={16} />}
              {isEditing ? "حفظ التغييرات" : "تعديل الميزانية"}
            </Button>
            <Button variant="outline" onClick={saveScenario}>
              <Save className="ml-2" size={16} />
              حفظ السيناريو
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Budget Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>الميزانية الإعلانية وتوزيعها</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="text-sm font-medium">الميزانية الإجمالية:</label>
                  <div className="flex flex-col space-y-2">
                    <Input 
                      type="number"
                      value={totalBudget}
                      onChange={(e) => setTotalBudget(Number(e.target.value))}
                      className="w-full"
                      disabled={!isEditing}
                    />
                    <div className="pt-2">
                      <label className="text-sm font-medium pb-1 block">محاكاة تأثير تغيير الميزانية:</label>
                      <Slider
                        defaultValue={[totalBudget]}
                        max={500000}
                        step={10000}
                        onValueChange={(value) => setSimulatedBudget(value[0])}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground pt-1">
                        <span>100,000</span>
                        <span>300,000</span>
                        <span>500,000</span>
                      </div>
                    </div>
                    {simulatedBudget !== totalBudget && (
                      <Button 
                        size="sm" 
                        onClick={() => setTotalBudget(simulatedBudget)}
                        className="w-full mt-2"
                      >
                        تطبيق الميزانية المقترحة: {simulatedBudget.toLocaleString()}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[80px]">نشط</TableHead>
                        <TableHead>الهدف</TableHead>
                        <TableHead>الميزانية</TableHead>
                        <TableHead>النسبة</TableHead>
                        <TableHead>تكلفة النتيجة</TableHead>
                        <TableHead>النتائج</TableHead>
                        <TableHead>CPM</TableHead>
                        <TableHead>الظهور</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {budgetRows.map((row) => (
                        <TableRow key={row.id} className={row.isActive ? "" : "opacity-50"}>
                          <TableCell>
                            <input 
                              type="checkbox" 
                              checked={row.isActive} 
                              onChange={() => toggleRowActive(row.id)}
                              disabled={!isEditing}
                              className="w-4 h-4"
                            />
                          </TableCell>
                          <TableCell>{row.objective}</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={row.budget}
                              onChange={(e) => handleBudgetChange(row.id, Number(e.target.value))}
                              disabled={!isEditing || !row.isActive}
                              className="w-24"
                            />
                          </TableCell>
                          <TableCell>{row.percentage}%</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={row.costPerResult}
                              onChange={(e) => handleCostPerResultChange(row.id, Number(e.target.value))}
                              disabled={!isEditing || !row.isActive}
                              className="w-24"
                            />
                          </TableCell>
                          <TableCell>{row.results.toLocaleString()}</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={row.cpm}
                              onChange={(e) => handleCPMChange(row.id, Number(e.target.value))}
                              disabled={!isEditing || !row.isActive}
                              className="w-24"
                            />
                          </TableCell>
                          <TableCell>{row.impressions.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Budget Distribution Chart */}
          <Card>
            <CardHeader>
              <CardTitle>توزيع الميزانية</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ChartContainer 
                config={{
                  awareness: { color: '#0088FE', label: 'الوعي بالعلامة التجارية' },
                  engagement: { color: '#00C49F', label: 'تفاعل' },
                  messages: { color: '#FFBB28', label: 'رسائل' },
                  leads: { color: '#FF8042', label: 'Leads' }
                }}
                className="h-80"
              >
                <PieChart>
                  <Pie
                    data={getBudgetChartData()}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {getBudgetChartData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend layout="vertical" verticalAlign="middle" align="right" />
                  <ChartTooltip />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Expected Results */}
          <Card>
            <CardHeader>
              <CardTitle>النتائج المتوقعة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                  <div className="text-2xl font-bold">{totalResults.expectedSales.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">إجمالي المبيعات المتوقعة</p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                  <div className="text-2xl font-bold">{(totalResults.spendingPercentage * 100).toFixed(1)}%</div>
                  <p className="text-sm text-muted-foreground">نسبة الإنفاق من المبيعات</p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                  <div className="text-2xl font-bold">{totalResults.sql.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">العملاء المؤهلين للمبيعات (SQL)</p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                  <div className="text-2xl font-bold">{totalResults.mql.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">العملاء المؤهلين للتسويق (MQL)</p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                  <div className="text-2xl font-bold">{(totalResults.sqlConversion * 100)}%</div>
                  <p className="text-sm text-muted-foreground">نسبة تحويل SQL</p>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                  <div className="text-2xl font-bold">{(totalResults.mqlConversion * 100)}%</div>
                  <p className="text-sm text-muted-foreground">نسبة تحويل MQL</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* ROI Projection */}
          <Card>
            <CardHeader>
              <CardTitle>تقدير العائد على الاستثمار</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer 
                config={{
                  sales: { color: '#0088FE', label: 'المبيعات المتوقعة' },
                  budget: { color: '#00C49F', label: 'الميزانية' }
                }}
                className="h-80"
              >
                <LineChart data={getProjectionData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="budget" tickFormatter={(value) => `${(value/1000)}k`} />
                  <YAxis tickFormatter={(value) => `${(value/1000000).toFixed(1)}M`} />
                  <ChartTooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sales" stroke="#0088FE" name="المبيعات المتوقعة" />
                  <Line type="monotone" dataKey="budget" stroke="#00C49F" name="الميزانية" />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Insights & Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calculator className="ml-2" size={20} />
              التوصيات والرؤى
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {getInsights().map((insight, index) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 ml-2"></span>
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Saved Scenarios */}
        {scenarios.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <GitCompare className="ml-2" size={20} />
                السيناريوهات المحفوظة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scenarios.map((scenario, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg cursor-pointer hover:bg-secondary/10 transition-colors ${
                      currentScenario === scenario.name ? "border-primary bg-primary/10" : ""
                    }`}
                    onClick={() => loadScenario(scenario.name)}
                  >
                    <h3 className="font-semibold">{scenario.name}</h3>
                    <div className="text-sm text-muted-foreground mt-1">
                      الميزانية: {scenario.budget.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
