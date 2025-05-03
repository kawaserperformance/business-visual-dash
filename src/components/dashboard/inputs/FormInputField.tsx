
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResponsive } from "@/hooks/use-responsive";

interface FormInputFieldProps {
  id: string;
  name: string;
  label: string;
  value: number | string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  helperText?: string;
  min?: string;
  max?: string;
  step?: string;
}

export function FormInputField({
  id,
  name,
  label,
  value,
  onChange,
  helperText,
  min,
  max,
  step
}: FormInputFieldProps) {
  const { isMobile } = useResponsive();
  
  return (
    <div className="space-y-1.5 md:space-y-2">
      <Label htmlFor={id} className="text-sm md:text-base">{label}</Label>
      <Input
        id={id}
        name={name}
        type="number"
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className="text-left text-sm md:text-base h-9 md:h-10"
        dir="ltr"
      />
      {helperText && (
        <p className="text-xs md:text-sm text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}
