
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
  contactInfo?: {
    email: string;
    phone: string;
    website: string;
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
  summary?: string;
}

export interface ProductService {
  id: string;
  name: string;
  description: string;
  type: "product" | "service";
  price: number;
  cost: number;
  category: string;
  imageUrl?: string;
  features?: string[];
  status?: "active" | "draft" | "archived";
}

// Market Info
export interface MarketInfo {
  targetMarket: string;
  marketSize: string;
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
  marketShare?: string;
}

// Financial Plan
export interface FinancialPlan {
  initialInvestment: number;
  monthlyFixedCost: number;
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
}

// Marketing Strategy
export interface MarketingStrategy {
  budget: number;
  primaryChannels: string[];
  channels: MarketingChannel[];
  targetAudience?: string;
  valueProposition?: string;
  messagingStrategy?: string;
  funnelDistribution?: {
    awareness: number;
    consideration: number;
    conversion: number;
    retention: number;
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
