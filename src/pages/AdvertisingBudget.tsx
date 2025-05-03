
import React from "react";
import { Button } from "@/components/ui/button";
import { Pencil, Save, Download, Languages } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BudgetScenarios } from "@/features/advertising/components/BudgetScenarios";
import { LoadingState } from "@/components/business-info/LoadingState";
import { useAdvertisingBudget } from "@/features/advertising/hooks/useAdvertisingBudget";
import { ObjectiveView } from "@/features/advertising/components/ObjectiveView";
import { PlatformView } from "@/features/advertising/components/PlatformView";
import { generalStrategyTemplate } from "@/features/advertising/constants";
import { Link } from "react-router-dom";

export default function AdvertisingBudget() {
  const {
    loading,
    currentView,
    setCurrentView,
    activeTab,
    setActiveTab,
    isEditing,
    setIsEditing,
    totalBudget,
    setTotalBudget,
    simulatedBudget,
    setSimulatedBudget,
    planName,
    setPlanName,
    plans,
    budgetRows,
    platforms,
    totalResults,
    totalPercentage,
    validationError,
    handleBudgetChange,
    handleCPMChange,
    handleCostPerResultChange,
    toggleRowActive,
    handlePlatformSelection,
    handlePercentageChange,
    autoDistribute,
    savePlan,
    loadPlan,
    deletePlan,
    getCurrentScenario
  } = useAdvertisingBudget();
  
  // If still loading, show loading state
  if (loading) {
    return <LoadingState message="جاري تحميل خطة الميزانية..." />;
  }

  return (
    <div dir="rtl" className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">تخطيط الميزانية الإعلانية</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? <Save className="ml-2" size={16} /> : <Pencil className="ml-2" size={16} />}
            {isEditing ? "حفظ التغييرات" : "تعديل الميزانية"}
          </Button>
          <Button variant="outline" onClick={savePlan}>
            <Save className="ml-2" size={16} />
            حفظ السيناريو
          </Button>
          <Button variant="outline" asChild>
            <Link to="/ad-budget-allocation">
              <Languages className="ml-2" size={16} />
              الانتقال لتوزيع الميزانية
            </Link>
          </Button>
        </div>
      </div>

      <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as "objective" | "platform")} className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="objective" className="flex gap-2 items-center">
            نهج الأهداف التسويقية
          </TabsTrigger>
          <TabsTrigger value="platform" className="flex gap-2 items-center">
            نهج المنصات الرقمية
          </TabsTrigger>
        </TabsList>

        <TabsContent value="objective" className="space-y-6">
          <ObjectiveView
            totalBudget={totalBudget}
            setTotalBudget={setTotalBudget}
            simulatedBudget={simulatedBudget}
            setSimulatedBudget={setSimulatedBudget}
            budgetRows={budgetRows}
            handleBudgetChange={handleBudgetChange}
            handleCPMChange={handleCPMChange}
            handleCostPerResultChange={handleCostPerResultChange}
            toggleRowActive={toggleRowActive}
            totalResults={totalResults}
            isEditing={isEditing}
          />
        </TabsContent>
        
        <TabsContent value="platform" className="space-y-6">
          <PlatformView
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            platforms={platforms}
            handlePlatformSelection={handlePlatformSelection}
            handlePercentageChange={handlePercentageChange}
            totalPercentage={totalPercentage}
            validationError={validationError}
            autoDistribute={autoDistribute}
            totalBudget={totalBudget}
            setTotalBudget={setTotalBudget}
            isEditing={isEditing}
            generalStrategy={generalStrategyTemplate || []}
          />
        </TabsContent>
      </Tabs>

      <BudgetScenarios
        scenarios={plans.map(plan => ({
          id: plan.id,
          name: plan.name,
          budget: plan.totalBudget,
          // Adding required properties for Scenario type
          rows: []
        }))}
        currentScenario={planName}
        loadScenario={(scenario) => {
          const planToLoad = plans.find(p => p.id === scenario.id);
          if (planToLoad) {
            loadPlan(planToLoad);
          }
        }}
        saveCurrentScenario={savePlan}
        deleteScenario={deletePlan}
        planName={planName}
        setPlanName={setPlanName}
      />
      
      <div className="bg-muted p-4 rounded-lg mt-4">
        <h3 className="font-medium mb-2">الصفحات ذات الصلة</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to="/marketing">استراتيجية التسويق</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/ad-budget-allocation">توزيع الميزانية الإعلانية</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
