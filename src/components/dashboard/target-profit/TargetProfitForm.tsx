
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface TargetProfitFormProps {
  targetProfit: number;
  onTargetProfitChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onApplyTargetProfit: () => void;
}

export function TargetProfitForm({ 
  targetProfit, 
  onTargetProfitChange, 
  onApplyTargetProfit 
}: TargetProfitFormProps) {
  return (
    <div>
      <Label htmlFor="targetProfit">الربح الشهري المستهدف</Label>
      <div className="flex mt-1">
        <Input
          id="targetProfit"
          type="number"
          value={targetProfit}
          onChange={onTargetProfitChange}
          className="flex-1"
        />
        <Button
          onClick={onApplyTargetProfit}
          className="mr-2"
        >
          تطبيق
        </Button>
      </div>
    </div>
  );
}
