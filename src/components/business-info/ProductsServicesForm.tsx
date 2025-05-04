
import React from "react";
import { ProductsServices } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";
import { ProductItemDialog } from "./products/ProductItemDialog";
import { ProductsTable } from "./products/ProductsTable";
import { ProductStats } from "./products/ProductStats";
import { useProductsForm } from "@/hooks/business/useProductsForm";

interface ProductsServicesFormProps {
  data: ProductsServices;
  onUpdate: (data: Partial<ProductsServices>) => void;
  onFieldChange?: () => void;
}

export const ProductsServicesForm: React.FC<ProductsServicesFormProps> = ({ 
  data, 
  onUpdate, 
  onFieldChange 
}) => {
  const {
    isDialogOpen,
    setIsDialogOpen,
    currentItem,
    formData,
    setFormData,
    safeItems,
    productsData,
    handleSaveItem,
    handleDeleteItem,
    openAddDialog,
    openEditDialog,
    getFieldError
  } = useProductsForm({
    data,
    onUpdate,
    onFieldChange
  });

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>المنتجات والخدمات</CardTitle>
          <Button onClick={openAddDialog}>
            <Plus className="ml-2 h-4 w-4" />
            إضافة منتج/خدمة
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <ProductsTable 
              items={safeItems}
              onEdit={openEditDialog}
              onDelete={handleDeleteItem}
            />
            
            {safeItems.length > 0 && (
              <>
                <Separator className="my-4" />
                <ProductStats
                  averageUnitCost={productsData.averageUnitCost}
                  averageSellingPrice={productsData.averageSellingPrice}
                  averageProfitMargin={productsData.averageProfitMargin}
                />
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <ProductItemDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        currentItem={currentItem}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSaveItem}
        getFieldError={getFieldError}
      />
    </>
  );
};
