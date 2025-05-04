
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

export interface BusinessContextType {
  businessInfo: BusinessInformation | null;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  isLoading: boolean;
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  saveAllData: () => Promise<void>;
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => any;
  syncParamsWithBusinessInfo: (businessInfo: BusinessInformation) => BusinessInformation | null;
  syncBusinessInfoWithParams: (businessInfo: BusinessInformation) => Partial<BusinessParams>;
}

// Default business parameters
export const defaultBusinessParams: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMarginPercent: 30,
  variableCostPercent: 10,
  initialInvestment: 500000,
  funnelDistribution: {
    tofu: 50,
    mofu: 30,
    bofu: 20
  },
  marketingCosts: {
    marketingBudget: 120000, // Added missing required field
    advertisingCostPercent: 10, 
    advertisingTaxRate: 0.14,
    contentProductionCost: 15000,
    influencerCost: 30000,
    marketingTeamCost: 25000,
  }
};
