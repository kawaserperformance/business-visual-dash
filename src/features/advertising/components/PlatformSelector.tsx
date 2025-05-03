
import React from "react";
import { Platform } from "../types/budget-plan";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { formatCurrency } from "@/utils/calculationUtils";

interface PlatformSelectorProps {
  platforms: Platform[];
  handlePlatformSelection: (platformId: string) => void;
  handlePercentageChange: (platformId: string, value: number) => void;
  totalBudget: number;
}

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  platforms,
  handlePlatformSelection,
  handlePercentageChange,
  totalBudget
}) => {
  // حساب إجمالي النسبة المستخدمة
  const totalPercentage = platforms
    .filter(platform => platform.isSelected)
    .reduce((total, platform) => total + platform.percentage, 0);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium">المنصات المتاحة</span>
        <span className="text-sm text-muted-foreground">
          النسبة المخصصة: {totalPercentage.toFixed(1)}%
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {platforms.map((platform) => (
          <div key={platform.id} className="border rounded-md p-4 space-y-4">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Checkbox 
                id={`platform-${platform.id}`} 
                checked={platform.isSelected}
                onCheckedChange={() => handlePlatformSelection(platform.id)}
              />
              <Label htmlFor={`platform-${platform.id}`} className="font-medium">
                {platform.name}
              </Label>
            </div>
            
            {platform.isSelected && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>النسبة المخصصة:</span>
                  <span className="font-medium">{platform.percentage}%</span>
                </div>
                
                <Slider 
                  min={0}
                  max={100}
                  step={1}
                  value={[platform.percentage]}
                  onValueChange={(values) => handlePercentageChange(platform.id, values[0])}
                  className="my-2"
                />
                
                <div className="flex justify-between text-sm">
                  <span>الميزانية:</span>
                  <span className="font-medium">{formatCurrency(platform.budget)}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
