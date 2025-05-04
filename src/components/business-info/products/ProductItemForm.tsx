
import React from "react";
import { ProductService } from "@/types/business-info";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ProductItemFormProps {
  formData: Omit<ProductService, "id">;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  getFieldError: (fieldName: string) => string | null;
}

export const ProductItemForm: React.FC<ProductItemFormProps> = ({
  formData,
  onInputChange,
  getFieldError
}) => {
  return (
    <div className="grid gap-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="name">
          اسم المنتج/الخدمة
          <span className="text-destructive"> *</span>
        </Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={onInputChange}
          placeholder="أدخل اسم المنتج أو الخدمة"
          className={getFieldError("name") ? "border-destructive" : ""}
        />
        {getFieldError("name") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("name")}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">وصف المنتج/الخدمة</Label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onInputChange}
          placeholder="وصف مختصر للمنتج أو الخدمة"
          rows={3}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="unitCost">
            تكلفة الوحدة
            <span className="text-destructive"> *</span>
          </Label>
          <Input
            id="unitCost"
            name="unitCost"
            type="number"
            value={formData.unitCost}
            onChange={onInputChange}
            min={0}
            step={0.01}
            className={getFieldError("unitCost") ? "border-destructive" : ""}
          />
          {getFieldError("unitCost") && (
            <p className="text-sm font-medium text-destructive">{getFieldError("unitCost")}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="sellingPrice">
            سعر البيع
            <span className="text-destructive"> *</span>
          </Label>
          <Input
            id="sellingPrice"
            name="sellingPrice"
            type="number"
            value={formData.sellingPrice}
            onChange={onInputChange}
            min={0}
            step={0.01}
            className={getFieldError("sellingPrice") ? "border-destructive" : ""}
          />
          {getFieldError("sellingPrice") && (
            <p className="text-sm font-medium text-destructive">{getFieldError("sellingPrice")}</p>
          )}
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="profitMargin">هامش الربح (%)</Label>
        <Input
          id="profitMargin"
          name="profitMargin"
          type="number"
          value={formData.profitMargin}
          onChange={onInputChange}
          min={0}
          max={100}
          step={0.01}
          disabled
        />
        <p className="text-xs text-muted-foreground mt-1">
          يتم حساب هامش الربح تلقائيًا بناءً على تكلفة الوحدة وسعر البيع
        </p>
      </div>
    </div>
  );
};
