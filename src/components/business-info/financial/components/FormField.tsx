
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  step?: string;
  min?: string;
  placeholder?: string;
  value: string | number;
  error?: string;
  register: any;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  type = "number",
  step = "1",
  min = "0",
  placeholder,
  value,
  error,
  register
}) => {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        step={step}
        min={min}
        placeholder={placeholder || `أدخل ${label}`}
        {...register(id)}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
