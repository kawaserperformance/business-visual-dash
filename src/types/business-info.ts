
// Define all the core types used throughout the application

// Business Base Types
export interface ContactInfo {
  email: string;
  phone: string;
  website: string;
  address: string;
}

export interface BasicInfo {
  businessName: string;
  industry: string;
  description: string;
  foundedDate: string;
  employeesCount: number;
  location: string;
  contactInfo: ContactInfo;
  businessType: string;
  foundedYear: string;
}

export interface ProductService {
  id: string;
  name: string;
  description: string;
  unitCost: number;
  sellingPrice: number;
  profitMargin: number;
  category?: string;
  price?: number; // Alias for sellingPrice for backward compatibility
}

export interface ProductsServices {
  items: ProductService[];
  averageUnitCost: number;
  averageSellingPrice: number;
  averageProfitMargin: number;
}

export interface Competitor {
  id: string;
  name: string;
  strengths: string;
  weaknesses: string;
  marketShare: number;
}

export interface MarketInfo {
  targetMarket: string;
  marketSize: number;
  competitors: Competitor[];
  marketShare: number;
  marketGrowthRate: number;
  targetAudience: string;
  marketTrend: string;
}

export interface FinancialPlan {
  monthlyFixedCost: number;
  monthlyVariableCostMargin: number;
  expectedMonthlyUnits: number;
  expectedRevenueGrowth: number;
  initialInvestment: number;
  breakEvenTimeframe: number;
  revenueStreams: { id: string; name: string; amount: number }[];
}

export interface MarketingChannel {
  id: string;
  name: string;
  budget: number;
  description: string;
}

export interface MarketingStrategy {
  channels: MarketingChannel[];
  marketingBudget: number;
  advertisingCostPercentage: number;
  contentProductionCost: number;
  influencerMarketingCost: number;
  marketingTeamCost: number;
  advertisingTaxRate: number;
}

export interface BusinessRule {
  id: string;
  name: string;
  description: string;
  condition: string;
  action: string;
  isActive: boolean;
  priority: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unitCost: number;
  reorderPoint: number;
  category: string;
}

export interface BusinessInformation {
  basicInfo: BasicInfo;
  productsServices: ProductsServices;
  marketInfo: MarketInfo;
  financialPlan: FinancialPlan;
  marketingStrategy: MarketingStrategy;
  businessRules: {
    rules: BusinessRule[];
  };
  inventory: {
    items: InventoryItem[];
  };
}

// Type for default business information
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
    advertisingTaxRate: 0.14
  },
  businessRules: {
    rules: []
  },
  inventory: {
    items: []
  }
};
