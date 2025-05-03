
import React from "react";
import { Accordion } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Platform } from "@/features/advertising/types/budget-plan";
import { AlertCircle, FunnelIcon } from "lucide-react";
import { PlatformStrategy } from "./strategies/PlatformStrategy";
import { GeneralStrategy } from "./strategies/GeneralStrategy";
import { FunnelStrategy } from "./strategies/FunnelStrategy";
import { formatCurrency } from "@/utils/calculationUtils";

interface StrategiesViewProps {
  platforms: Platform[];
  generalStrategy: string[];
  funnelDistribution?: { tofu: number; mofu: number; bofu: number };
  totalBudget?: number;
}

export const StrategiesView: React.FC<StrategiesViewProps> = ({ 
  platforms, 
  generalStrategy,
  funnelDistribution = { tofu: 40, mofu: 40, bofu: 20 },
  totalBudget = 0
}) => {
  return (
    <div className="space-y-6">
      {funnelDistribution && totalBudget && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <FunnelIcon className="h-5 w-5" />
              <span>استراتيجية القمع التسويقي</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FunnelStrategy
              funnelDistribution={funnelDistribution}
              totalBudget={totalBudget}
            />
          </CardContent>
        </Card>
      )}
      
      {platforms.length === 0 && !funnelDistribution && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            لم يتم اختيار أي منصة بعد. يرجى اختيار منصة واحدة على الأقل لعرض الاستراتيجيات.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>الاستراتيجية العامة</CardTitle>
        </CardHeader>
        <CardContent>
          <GeneralStrategy generalStrategy={generalStrategy} />
        </CardContent>
      </Card>
    </div>
  );
};
