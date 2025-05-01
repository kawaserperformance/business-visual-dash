
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GitCompare } from "lucide-react";
import { Scenario } from "../types";

interface SavedScenariosProps {
  scenarios: Scenario[];
  currentScenario: string;
  loadScenario: (name: string) => void;
}

export const SavedScenarios: React.FC<SavedScenariosProps> = ({
  scenarios,
  currentScenario,
  loadScenario
}) => {
  if (scenarios.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <GitCompare className="ml-2" size={20} />
          السيناريوهات المحفوظة
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scenarios.map((scenario, index) => (
            <div
              key={index}
              className={`p-4 border rounded-lg cursor-pointer hover:bg-secondary/10 transition-colors ${
                currentScenario === scenario.name ? "border-primary bg-primary/10" : ""
              }`}
              onClick={() => loadScenario(scenario.name)}
            >
              <h3 className="font-semibold">{scenario.name}</h3>
              <div className="text-sm text-muted-foreground mt-1">
                الميزانية: {scenario.budget.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
