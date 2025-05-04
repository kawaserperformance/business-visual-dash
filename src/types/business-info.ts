
// Only adding the DEFAULT_BUSINESS_INFO part to include the new fields
export const DEFAULT_BUSINESS_INFO: BusinessInformation = {
  basicInfo: {
    businessName: "",
    industry: "",
    description: "",
    foundedDate: "",
    employeesCount: 0,
    location: "",
    contactInfo: {
      email: "",
      phone: "",
      website: "",
      address: ""
    },
    businessType: "",
    foundedYear: ""
  },
  productsServices: {
    items: [],
    averageUnitCost: 0,
    averageSellingPrice: 0,
    averageProfitMargin: 0
  },
  marketInfo: {
    targetMarket: "",
    marketSize: 0,
    competitors: [],
    marketShare: 0,
    marketGrowthRate: 0,
    targetAudience: "",
    marketTrend: ""
  },
  financialPlan: {
    monthlyFixedCost: 0,
    monthlyVariableCostMargin: 0,
    expectedMonthlyUnits: 0,
    expectedRevenueGrowth: 0,
    initialInvestment: 0,
    breakEvenTimeframe: 0,
    revenueStreams: []
  },
  marketingStrategy: {
    channels: [],
    marketingBudget: 0,
    advertisingCostPercentage: 0,
    contentProductionCost: 0,
    influencerMarketingCost: 0,
    marketingTeamCost: 0,
    advertisingTaxRate: 0.14 // Set default value to match BusinessParams
  },
  businessRules: {
    rules: []
  },
  inventory: {
    items: []
  }
};
