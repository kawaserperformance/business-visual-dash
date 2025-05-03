
import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessRulesList } from "@/components/business-rules/BusinessRulesList";
import { BusinessRulesForm } from "@/components/business-rules/BusinessRulesForm";
import { Users, BookOpen, Filter, BarChart2, Link2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BusinessRule } from "@/types/business-info";

const BusinessRules = () => {
  const [activeTab, setActiveTab] = useState("view");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const { businessInfo, isLoading } = useBusinessContext();
  
  // Extract business rules from context or provide empty array if not exists
  const allRules = businessInfo?.businessRules?.rules || [];
  
  // Apply filters to rules
  const filteredRules = useMemo(() => {
    return allRules.filter(rule => {
      // Search query filter
      const matchesSearch = searchQuery === "" || 
        rule.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        rule.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Category filter
      const matchesCategory = categoryFilter === "all" || rule.category === categoryFilter;
      
      // Priority filter
      const matchesPriority = priorityFilter === "all" || rule.priority === priorityFilter;
      
      // Status filter
      const matchesStatus = statusFilter === "all" || rule.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
    });
  }, [allRules, searchQuery, categoryFilter, priorityFilter, statusFilter]);
  
  // Calculate statistics
  const statistics = useMemo(() => {
    if (!allRules.length) return null;
    
    const categoriesCount = allRules.reduce((acc, rule) => {
      acc[rule.category] = (acc[rule.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const prioritiesCount = {
      high: allRules.filter(rule => rule.priority === "high").length,
      medium: allRules.filter(rule => rule.priority === "medium").length,
      low: allRules.filter(rule => rule.priority === "low").length
    };
    
    const statusesCount = {
      active: allRules.filter(rule => rule.status === "active").length,
      inactive: allRules.filter(rule => rule.status === "inactive").length,
      draft: allRules.filter(rule => rule.status === "draft").length
    };
    
    return { categoriesCount, prioritiesCount, statusesCount };
  }, [allRules]);
  
  // Get unique categories for filter
  const categories = useMemo(() => {
    const uniqueCategories = new Set(allRules.map(rule => rule.category));
    return Array.from(uniqueCategories);
  }, [allRules]);
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">جاري تحميل البيانات...</div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              قواعد الأعمال
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-lg font-medium flex items-center">
                <Users className="mr-2 h-5 w-5" />
                إدارة قواعد العمل للمشروع
              </h3>
              <p className="text-muted-foreground mt-1">
                تساعدك قواعد الأعمال على تنظيم وإدارة سير العمل في المشروع وتحديد الإجراءات والسياسات التي تضمن نجاح المشروع.
              </p>
            </div>
            
            {/* إحصائيات سريعة عن قواعد الأعمال */}
            {statistics && allRules.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-medium">حالة القواعد</h4>
                      <BarChart2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="mt-2 flex gap-2 flex-wrap">
                      <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        نشطة {statistics.statusesCount.active}
                      </Badge>
                      <Badge variant="outline" className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">
                        غير نشطة {statistics.statusesCount.inactive}
                      </Badge>
                      <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                        مسودة {statistics.statusesCount.draft}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-medium">الأولوية</h4>
                      <BarChart2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="mt-2 flex gap-2 flex-wrap">
                      <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                        عالية {statistics.prioritiesCount.high}
                      </Badge>
                      <Badge variant="outline" className="bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400">
                        متوسطة {statistics.prioritiesCount.medium}
                      </Badge>
                      <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                        منخفضة {statistics.prioritiesCount.low}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-medium">إجمالي القواعد</h4>
                      <BarChart2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="mt-2">
                      <p className="text-2xl font-bold">{allRules.length}</p>
                      <p className="text-xs text-muted-foreground">قاعدة أعمال نشطة وغير نشطة</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            
            <Separator />
            
            <Tabs 
              defaultValue="view" 
              value={activeTab} 
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid grid-cols-2 w-full max-w-md mb-4">
                <TabsTrigger value="view">عرض القواعد</TabsTrigger>
                <TabsTrigger value="add">إضافة قاعدة جديدة</TabsTrigger>
              </TabsList>
              
              <TabsContent value="view" className="space-y-4">
                {/* خيارات التصفية */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4 items-end">
                      <div className="flex-1">
                        <label htmlFor="search" className="text-sm mb-2 block">بحث</label>
                        <div className="relative">
                          <Input 
                            id="search"
                            type="text"
                            placeholder="ابحث عن قاعدة..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="category" className="text-sm mb-2 block">الفئة</label>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                          <SelectTrigger id="category" className="w-[160px]">
                            <SelectValue placeholder="جميع الفئات" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">جميع الفئات</SelectItem>
                            {categories.map(category => (
                              <SelectItem key={category} value={category}>
                                {mapCategoryToArabic(category)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label htmlFor="priority" className="text-sm mb-2 block">الأولوية</label>
                        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                          <SelectTrigger id="priority" className="w-[160px]">
                            <SelectValue placeholder="جميع الأولويات" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">جميع الأولويات</SelectItem>
                            <SelectItem value="high">عالية</SelectItem>
                            <SelectItem value="medium">متوسطة</SelectItem>
                            <SelectItem value="low">منخفضة</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label htmlFor="status" className="text-sm mb-2 block">الحالة</label>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                          <SelectTrigger id="status" className="w-[160px]">
                            <SelectValue placeholder="جميع الحالات" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">جميع الحالات</SelectItem>
                            <SelectItem value="active">نشطة</SelectItem>
                            <SelectItem value="inactive">غير نشطة</SelectItem>
                            <SelectItem value="draft">مسودة</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSearchQuery("");
                          setCategoryFilter("all");
                          setPriorityFilter("all");
                          setStatusFilter("all");
                        }}
                        size="sm"
                      >
                        إعادة ضبط
                      </Button>
                    </div>
                    
                    {/* معلومات عن نتائج التصفية */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {filteredRules.length === allRules.length ? (
                          <>إظهار جميع القواعد ({allRules.length})</>
                        ) : (
                          <>إظهار {filteredRules.length} من أصل {allRules.length} قاعدة</>
                        )}
                      </div>
                      <div className="flex items-center text-sm">
                        <Filter className="h-4 w-4 ml-1" />
                        تصفية القواعد
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <BusinessRulesList rules={filteredRules} />
              </TabsContent>
              
              <TabsContent value="add" className="space-y-4">
                <BusinessRulesForm onSuccess={() => setActiveTab("view")} />
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/50 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <h3 className="text-sm font-medium flex items-center">
              <Link2 className="h-4 w-4 ml-1" />
              الصفحات ذات الصلة
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/inventory">إدارة المخزون</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/data-relationships">علاقات البيانات</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/business-info">بيانات النشاط</Link>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

// Helper function to map category names to Arabic
function mapCategoryToArabic(category: string): string {
  const categoryNames: Record<string, string> = {
    'operational': 'تشغيلية',
    'financial': 'مالية',
    'marketing': 'تسويقية',
    'human_resources': 'موارد بشرية',
    'legal': 'قانونية',
    'quality': 'جودة',
    'customer_service': 'خدمة عملاء',
    'other': 'أخرى'
  };
  
  return categoryNames[category] || category;
}

export default BusinessRules;
