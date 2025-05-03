
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

// Default business parameters
export const defaultBusinessParams: BusinessParams = {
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
  funnelDistribution: {
    tofu: 40,
    mofu: 40,
    bofu: 20
  }
};

// Business context type definition
export interface BusinessContextType {
  businessInfo: BusinessInformation | null;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  isLoading: boolean;
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => void;
  saveAllData: () => Promise<void>;
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => Record<string, string[]>;
  syncParamsWithBusinessInfo: (businessInfo: BusinessInformation) => BusinessInformation | null;
  syncBusinessInfoWithParams: (businessInfo: BusinessInformation | null) => BusinessParams; // Added new function
}
