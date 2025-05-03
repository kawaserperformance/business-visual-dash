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
}

export interface ProductService {
  id: string;
  name: string;
  description: string;
  unitCost: number;
  sellingPrice: number;
  profitMargin: number;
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
  marketShare?: number;
}

export interface MarketInfo {
  targetMarket: string;
  marketSize: number;
  competitors: Competitor[];
  marketShare: number;
  marketGrowthRate: number;
  targetAudience: string;
}

export interface FinancialPlan {
  monthlyFixedCost: number;
  monthlyVariableCostMargin: number;
  expectedMonthlyUnits: number;
  expectedRevenueGrowth: number;
  initialInvestment: number;
  breakEvenTimeframe: number;
}

export interface MarketingChannel {
  id: string;
  name: string;
  budget: number;
  description: string;
}

export interface BusinessRule {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: "high" | "medium" | "low";
  affects: string[];
  status: "active" | "inactive" | "draft";
}

export interface BusinessRules {
  rules: BusinessRule[];
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  currentQuantity: number;
  minQuantity: number;
  optimalQuantity: number;
  unitCost: number;
  supplier: string;
  lastRestockDate: string;
  location: string;
  notes?: string;
}

export interface Inventory {
  items: InventoryItem[];
}

export interface MarketingStrategy {
  channels: MarketingChannel[];
  marketingBudget: number;
  advertisingCostPercentage: number;
  contentProductionCost: number;
  influencerMarketingCost: number;
  marketingTeamCost: number;
  advertisingTaxRate?: number;
  funnelDistribution?: {  // Add this field to store funnel distribution
    tofu: number;
    mofu: number;
    bofu: number;
  };
}

export interface BusinessInformation {
  basicInfo: BasicInfo;
  productsServices: ProductsServices;
  marketInfo: MarketInfo;
  financialPlan: FinancialPlan;
  marketingStrategy: MarketingStrategy;
  businessRules?: BusinessRules;
  inventory?: Inventory;
}

// Add the default business information export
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
    }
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
    targetAudience: ""
  },
  financialPlan: {
    monthlyFixedCost: 0,
    monthlyVariableCostMargin: 0,
    expectedMonthlyUnits: 0,
    expectedRevenueGrowth: 0,
    initialInvestment: 0,
    breakEvenTimeframe: 0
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
