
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

export interface MarketingStrategy {
  channels: MarketingChannel[];
  marketingBudget: number;
  advertisingCostPercentage: number;
  contentProductionCost: number;
  influencerMarketingCost: number;
  marketingTeamCost: number;
}

export interface BusinessInformation {
  basicInfo: BasicInfo;
  productsServices: ProductsServices;
  marketInfo: MarketInfo;
  financialPlan: FinancialPlan;
  marketingStrategy: MarketingStrategy;
}
