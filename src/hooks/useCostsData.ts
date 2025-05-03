
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { BusinessParams, calculateBusinessMetrics, generateCostBreakdownData, generateMarketingCostData, generateSensitivityScenarios } from "@/utils/calculationUtils";
import { getBusinessInfo, saveBusinessInfo } from "@/services/businessInfoSupabase";

export const useCostsData = () => {
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  
  const [businessParams, setBusinessParams] = useState<BusinessParams>({
    monthlyUnits: 1000,
    unitDirectCost: 3500,
    monthlyFixedCost: 60000,
    profitMargin: 0.3,
    variableCostMargin: 0.1,
    marketingCosts: {
      advertisingCostPercentage: 10,
      advertisingTaxRate: 0.14,
      contentProductionCost: 15000,
      influencerCost: 30000,
      marketingTeamCost: 25000,
    },
  });

  const results = calculateBusinessMetrics(businessParams);
  const costBreakdownData = generateCostBreakdownData(businessParams, results);
  const marketingCostData = generateMarketingCostData(businessParams, results);
  const sensitivityScenarios = generateSensitivityScenarios(businessParams);

  // Load saved business data
  useEffect(() => {
    const loadBusinessData = async () => {
      try {
        setLoading(true);
        const result = await getBusinessInfo();
        
        if (result.success && result.data?.financialPlan) {
          // Map financial plan data to business params
          const financialPlan = result.data.financialPlan;
          const marketingStrategy = result.data.marketingStrategy;
          
          setBusinessParams(prevParams => ({
            ...prevParams,
            monthlyUnits: financialPlan.expectedMonthlyUnits || prevParams.monthlyUnits,
            monthlyFixedCost: financialPlan.monthlyFixedCost || prevParams.monthlyFixedCost,
            variableCostMargin: financialPlan.monthlyVariableCostMargin / 100 || prevParams.variableCostMargin,
            marketingCosts: {
              ...prevParams.marketingCosts,
              advertisingCostPercentage: marketingStrategy?.advertisingCostPercentage || prevParams.marketingCosts.advertisingCostPercentage,
              contentProductionCost: marketingStrategy?.contentProductionCost || prevParams.marketingCosts.contentProductionCost,
              influencerCost: marketingStrategy?.influencerMarketingCost || prevParams.marketingCosts.influencerCost,
              marketingTeamCost: marketingStrategy?.marketingTeamCost || prevParams.marketingCosts.marketingTeamCost,
            }
          }));
          
          toast({
            title: "تم تحميل البيانات المحفوظة",
            description: "تم تحميل بيانات المشروع من قاعدة البيانات."
          });
        }
      } catch (error) {
        console.error("Error loading business data:", error);
        toast({
          title: "خطأ في تحميل البيانات",
          description: "لم نتمكن من تحميل البيانات المحفوظة.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };
    
    loadBusinessData();
  }, []);

  const handleUpdateParams = (params: BusinessParams) => {
    setBusinessParams(params);
  };

  const handleSaveData = async () => {
    try {
      setSaveLoading(true);
      
      // Get existing business info
      const existingData = await getBusinessInfo();
      const businessInfo = existingData.success && existingData.data 
        ? existingData.data 
        : {
            basicInfo: {
              businessName: "",
              industry: "",
              description: "",
              foundedDate: "",
              employeesCount: 0,
              location: "",
              contactInfo: { email: "", phone: "", website: "", address: "" }
            },
            productsServices: {
              items: [],
              averageUnitCost: businessParams.unitDirectCost,
              averageSellingPrice: businessParams.unitDirectCost * (1 + businessParams.profitMargin),
              averageProfitMargin: businessParams.profitMargin
            },
            marketInfo: {
              targetMarket: "",
              marketSize: 0,
              competitors: [],
              marketShare: 0,
              marketGrowthRate: 0,
              targetAudience: ""
            },
            financialPlan: {
              monthlyFixedCost: businessParams.monthlyFixedCost,
              monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
              expectedMonthlyUnits: businessParams.monthlyUnits,
              expectedRevenueGrowth: 0,
              initialInvestment: businessParams.monthlyFixedCost * 3,
              breakEvenTimeframe: Math.ceil(results.breakEvenUnits / businessParams.monthlyUnits)
            },
            marketingStrategy: {
              channels: [],
              marketingBudget: results.totalMarketingCost,
              advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
              contentProductionCost: businessParams.marketingCosts.contentProductionCost,
              influencerMarketingCost: businessParams.marketingCosts.influencerCost,
              marketingTeamCost: businessParams.marketingCosts.marketingTeamCost
            }
          };
      
      // Update the financial and marketing data
      businessInfo.financialPlan = {
        ...businessInfo.financialPlan,
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
        expectedMonthlyUnits: businessParams.monthlyUnits,
        breakEvenTimeframe: Math.ceil(results.breakEvenUnits / businessParams.monthlyUnits)
      };
      
      businessInfo.marketingStrategy = {
        ...businessInfo.marketingStrategy,
        marketingBudget: results.totalMarketingCost,
        advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
        contentProductionCost: businessParams.marketingCosts.contentProductionCost,
        influencerMarketingCost: businessParams.marketingCosts.influencerCost,
        marketingTeamCost: businessParams.marketingCosts.marketingTeamCost
      };
      
      // Save updated business info
      const saveResult = await saveBusinessInfo(businessInfo);
      
      if (saveResult.success) {
        toast({
          title: "تم الحفظ بنجاح",
          description: "تم حفظ بيانات المشروع وتحليل التكاليف."
        });
      } else {
        throw new Error(saveResult.error);
      }
    } catch (error: any) {
      console.error("Error saving data:", error);
      toast({
        title: "خطأ في حفظ البيانات",
        description: error.message || "لم نتمكن من حفظ البيانات، يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      });
    } finally {
      setSaveLoading(false);
    }
  };
  
  return {
    loading,
    saveLoading,
    businessParams,
    results,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios,
    handleUpdateParams,
    handleSaveData
  };
};
