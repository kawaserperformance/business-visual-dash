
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
  averageUnitCost?: number; // التكلفة المباشرة للوحدة
  averageSellingPrice?: number; // سعر البيع المتوسط للوحدة
  averageProfitMargin?: number; // هامش الربح بالنسبة المئوية (0-100)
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
  // القيم الأساسية - Main values
  initialInvestment: number; // الاستثمار الأولي
  monthlyFixedCost: number; // التكاليف الثابتة الشهرية
  monthlyVariableCostPercent: number; // نسبة التكلفة المتغيرة (0-100)
  monthlyUnits: number; // عدد الوحدات المتوقعة شهرياً
  unitPrice: number; // سعر بيع الوحدة
  
  // قيم مشتقة - Derived values
  breakEvenPoint?: number; // نقطة التعادل بالأشهر
  estimatedROI?: number; // العائد المتوقع على الاستثمار (0-100)
  
  // القيم الثانوية - Secondary values
  expectedRevenueGrowth?: number; // نمو الإيرادات المتوقع (0-100)
  marketingBudget?: number; // ميزانية التسويق الشهرية
  
  // المصفوفات - Arrays
  variableCosts?: { id: string; name: string; amount: number }[]; // التكاليف المتغيرة
  revenueStreams?: { id: string; name: string; amount: number }[]; // مصادر الإيرادات
  startupCosts?: { id: string; name: string; amount: number }[]; // تكاليف بدء التشغيل
  financialGoals?: string[]; // الأهداف المالية
  fundingSources?: { source: string; amount: number }[]; // مصادر التمويل
  
  // بيانات التوقعات - Projections data
  projections?: {
    months: number[];
    revenue: number[];
    expenses: number[];
    profit: number[];
  };
}

// Marketing Strategy
export interface MarketingStrategy {
  // القيم الأساسية - Main values
  marketingBudget: number; // ميزانية التسويق الشهرية
  advertisingCostPercent: number; // نسبة تكلفة الإعلان من المبيعات (0-100)
  advertisingTaxRate: number; // معدل الضريبة على الإعلانات (0-1)
  contentProductionCost: number; // تكلفة إنتاج المحتوى
  influencerMarketingCost: number; // تكلفة التسويق بالمؤثرين
  marketingTeamCost: number; // تكلفة فريق التسويق
  
  // القيم الثانوية - Secondary values
  primaryChannels?: string[]; // القنوات الأساسية
  channels?: MarketingChannel[]; // تفاصيل قنوات التسويق
  targetAudience?: string; // الجمهور المستهدف
  valueProposition?: string; // عرض القيمة
  messagingStrategy?: string; // استراتيجية الرسائل
  
  // توزيع قمع التسويق - Marketing funnel distribution
  funnelDistribution?: {
    tofu: number; // أعلى القمع (0-100)
    mofu: number; // وسط القمع (0-100)
    bofu: number; // أسفل القمع (0-100)
    awareness?: number; // الوعي (0-100)
    consideration?: number; // الاهتمام (0-100)
    conversion?: number; // التحويل (0-100)
    retention?: number; // الاحتفاظ (0-100)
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
    monthlyVariableCostPercent: 10,
    monthlyUnits: 1000,
    unitPrice: 5000,
    expectedRevenueGrowth: 20,
    breakEvenPoint: 12,
    estimatedROI: 25,
    marketingBudget: 120000,
    variableCosts: [],
    revenueStreams: [],
    startupCosts: [],
    financialGoals: ["تحقيق عائد استثمار بنسبة 25% خلال 3 سنوات"]
  },
  marketingStrategy: {
    marketingBudget: 120000,
    advertisingCostPercent: 10,
    advertisingTaxRate: 0.15,
    contentProductionCost: 15000,
    influencerMarketingCost: 30000,
    marketingTeamCost: 25000,
    primaryChannels: ["وسائل التواصل الاجتماعي", "التسويق بالمحتوى", "التسويق عبر البريد الإلكتروني"],
    channels: [],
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
