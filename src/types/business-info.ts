// Business Information Types
export interface BusinessInformation {
  id: string;
  basicInfo: BasicInfo;
  productsServices: ProductsServices;
  marketInfo: MarketInfo;
  financialPlan: FinancialPlan;
  marketingStrategy: MarketingStrategy;
  businessRules: BusinessRule[];
  inventory: {
    items: InventoryItem[];
  };
  lastUpdated?: string;
  version?: number;
}

// Basic Info
export interface BasicInfo {
  businessName: string;
  industry: string;
  businessType: string;
  location: string;
  description: string;
  foundedYear: string | number;
  foundedDate?: string;
  employeesCount?: number;
  contactInfo?: {
    email: string;
    phone: string;
    website: string;
    address?: string;
  };
  legalInfo?: {
    legalStructure: string;
    registrationNumber: string;
    taxId: string;
  };
}

// Products & Services
export interface ProductsServices {
  products: ProductService[];
  services: ProductService[];
  items?: ProductService[];
  summary?: string;
  averageUnitCost?: number;
  averageSellingPrice?: number;
  averageProfitMargin?: number;
}

export interface ProductService {
  id: string;
  name: string;
  description: string;
  type: "product" | "service";
  price: number;
  cost: number;
  category: string;
  unitCost?: number;
  sellingPrice?: number;
  profitMargin?: number;
  imageUrl?: string;
  features?: string[];
  status?: "active" | "draft" | "archived";
}

// Market Info
export interface MarketInfo {
  targetMarket: string;
  targetAudience?: string;
  marketSize: string | number;
  marketShare?: string | number;
  marketGrowthRate?: number;
  competitors: Competitor[];
  marketTrend: string;
  customerProfile?: string;
  researchFindings?: string;
  swotAnalysis?: {
    strengths: string;
    weaknesses: string;
    opportunities: string;
    threats: string;
  };
}

export interface Competitor {
  id: string;
  name: string;
  strengths: string;
  weaknesses: string;
  marketShare?: string | number;
}

// Financial Plan
export interface FinancialPlan {
  initialInvestment: number;
  monthlyFixedCost: number;
  monthlyVariableCostMargin?: number;
  expectedMonthlyUnits?: number;
  expectedRevenueGrowth?: number;
  breakEvenTimeframe?: string;
  variableCosts: { id: string; name: string; amount: number }[];
  revenueStreams: { id: string; name: string; amount: number }[];
  startupCosts: { id: string; name: string; amount: number }[];
  financialGoals: string[];
  estimatedROI: number;
  breakEvenPoint: number;
  fundingSources?: { source: string; amount: number }[];
  projections?: {
    months: number[];
    revenue: number[];
    expenses: number[];
    profit: number[];
  };
  unitPrice?: number;
  marketingBudget?: number;
}

// Marketing Strategy
export interface MarketingStrategy {
  budget: number;
  marketingBudget?: number;
  primaryChannels: string[];
  channels: MarketingChannel[];
  targetAudience?: string;
  valueProposition?: string;
  messagingStrategy?: string;
  advertisingCostPercentage?: number;
  advertisingTaxRate?: number;
  contentProductionCost?: number;
  influencerMarketingCost?: number;
  marketingTeamCost?: number;
  funnelDistribution?: {
    tofu?: number;
    mofu?: number;
    bofu?: number;
    awareness?: number;
    consideration?: number;
    conversion?: number;
    retention?: number;
  };
}

export interface MarketingChannel {
  id: string;
  name: string;
  budget: number;
  description: string;
  expectedROI: number;
  priority: "high" | "medium" | "low";
  status: "active" | "planned" | "paused";
  kpis?: string[];
}

// Business Rules
export interface BusinessRule {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: number;
  status: string;
  affects: string[];
  dateCreated: string;
  dateUpdated?: string;
}

// Add a compatibility field for components that use rules
export interface BusinessRulesList extends Array<BusinessRule> {
  rules?: BusinessRule[];
}

// Inventory
export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  category: string;
  sku: string;
  currentQuantity: number;
  minQuantity: number;
  optimalQuantity: number;
  unitCost: number;
  supplier: string;
  lastRestockDate: string;
  notes?: string;
}

// Marketing funnel distribution (for compatibility)
export interface FunnelDistribution {
  tofu: number;
  mofu: number;
  bofu: number;
  awareness?: number;
  consideration?: number;
  conversion?: number;
  retention?: number;
}

// Default Business Information
export const DEFAULT_BUSINESS_INFO: BusinessInformation = {
  id: "default",
  basicInfo: {
    businessName: "شركتي الجديدة",
    industry: "تكنولوجيا المعلومات",
    businessType: "شركة ناشئة",
    location: "المملكة العربية السعودية، الرياض",
    description: "شركة ناشئة في مجال تكنولوجيا المعلومات تقدم حلولًا مبتكرة",
    foundedYear: new Date().getFullYear(),
    employeesCount: 5,
    contactInfo: {
      email: "info@mycompany.com",
      phone: "+966 555 555 5555",
      website: "www.mycompany.com"
    },
    legalInfo: {
      legalStructure: "شركة ذات مسؤولية محدودة",
      registrationNumber: "1234567890",
      taxId: "0987654321"
    }
  },
  productsServices: {
    products: [],
    services: [],
    items: [],
    summary: "نقدم منتجات وخدمات تقنية مبتكرة",
    averageUnitCost: 3500,
    averageSellingPrice: 5000,
    averageProfitMargin: 30
  },
  marketInfo: {
    targetMarket: "الشركات الصغيرة والمتوسطة",
    targetAudience: "مدراء تقنية المعلومات والمدراء التنفيذيين",
    marketSize: "10 مليار ريال سعودي",
    marketShare: "0.5%",
    marketGrowthRate: 15,
    competitors: [],
    marketTrend: "نمو سريع مع زيادة التحول الرقمي"
  },
  financialPlan: {
    initialInvestment: 500000,
    monthlyFixedCost: 60000,
    monthlyVariableCostMargin: 10,
    expectedMonthlyUnits: 1000,
    expectedRevenueGrowth: 20,
    breakEvenTimeframe: "12 شهر",
    variableCosts: [],
    revenueStreams: [],
    startupCosts: [],
    financialGoals: ["تحقيق عائد استثمار بنسبة 25% خلال 3 سنوات"],
    estimatedROI: 25,
    breakEvenPoint: 12,
    unitPrice: 0,
    marketingBudget: 0
  },
  marketingStrategy: {
    budget: 120000,
    marketingBudget: 120000,
    primaryChannels: ["وسائل التواصل الاجتماعي", "التسويق بالمحتوى", "التسويق عبر البريد الإلكتروني"],
    channels: [],
    advertisingCostPercentage: 10,
    advertisingTaxRate: 0.15,
    contentProductionCost: 15000,
    influencerMarketingCost: 30000,
    marketingTeamCost: 25000,
    funnelDistribution: {
      tofu: 40,
      mofu: 30,
      bofu: 30,
      awareness: 40,
      consideration: 30,
      conversion: 20,
      retention: 10
    }
  },
  businessRules: [],
  inventory: {
    items: []
  }
};
