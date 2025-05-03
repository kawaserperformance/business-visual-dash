
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        type="number"
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className="text-left"
        dir="ltr"
      />
      {helperText && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}
