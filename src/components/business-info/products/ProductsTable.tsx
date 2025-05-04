
import React from "react";
import { ProductService } from "@/types/business-info";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils/formatting/formatters";
import { Edit, Trash } from "lucide-react";

interface ProductsTableProps {
  items: ProductService[];
  onEdit: (item: ProductService) => void;
  onDelete: (id: string) => void;
}

export const ProductsTable: React.FC<ProductsTableProps> = ({ 
  items, 
  onEdit, 
  onDelete 
}) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        لم يتم إضافة أي منتجات أو خدمات بعد.
        <br />
        اضغط على زر "إضافة منتج/خدمة" لإضافة منتج أو خدمة جديدة.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="text-right py-3 px-4 border-b">الاسم</th>
            <th className="text-right py-3 px-4 border-b">الوصف</th>
            <th className="text-right py-3 px-4 border-b">التكلفة</th>
            <th className="text-right py-3 px-4 border-b">سعر البيع</th>
            <th className="text-right py-3 px-4 border-b">هامش الربح</th>
            <th className="text-center py-3 px-4 border-b">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-muted/50">
              <td className="py-3 px-4 border-b">{item.name}</td>
              <td className="py-3 px-4 border-b">{item.description}</td>
              <td className="py-3 px-4 border-b">{formatCurrency(item.unitCost)}</td>
              <td className="py-3 px-4 border-b">{formatCurrency(item.sellingPrice)}</td>
              <td className="py-3 px-4 border-b">{item.profitMargin}%</td>
              <td className="py-3 px-4 border-b text-center">
                <div className="flex justify-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => onEdit(item)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onDelete(item.id)}>
                    <Trash className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
