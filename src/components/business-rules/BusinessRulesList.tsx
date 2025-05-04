
import React from "react";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash } from "lucide-react";
import { BusinessRule } from "@/types/business-info";

interface BusinessRulesListProps {
  businessRules: BusinessRule[];
  onEdit: (rule: BusinessRule) => void;
  onDelete: (id: string) => void;
}

export const BusinessRulesList: React.FC<BusinessRulesListProps> = ({
  businessRules,
  onEdit,
  onDelete
}) => {
  // Handle businessRules directly as array
  const rules = Array.isArray(businessRules) ? businessRules : [];
  
  if (rules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground mb-2">لم تتم إضافة أي قواعد عمل بعد.</p>
        <p className="text-muted-foreground">قم بإضافة قاعدة جديدة بالضغط على زر "إضافة قاعدة عمل".</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>عنوان القاعدة</TableHead>
          <TableHead>الوصف</TableHead>
          <TableHead>التصنيف</TableHead>
          <TableHead>الأولوية</TableHead>
          <TableHead>الحالة</TableHead>
          <TableHead className="text-right">الإجراءات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rules.map((rule) => (
          <TableRow key={rule.id}>
            <TableCell className="font-medium">{rule.title}</TableCell>
            <TableCell>{rule.description}</TableCell>
            <TableCell>{rule.category}</TableCell>
            <TableCell>
              <PriorityBadge priority={rule.priority} />
            </TableCell>
            <TableCell>
              <StatusBadge status={rule.status} />
            </TableCell>
            <TableCell className="flex justify-end space-x-2">
              <Button size="icon" variant="ghost" onClick={() => onEdit(rule)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => onDelete(rule.id)}>
                <Trash className="w-4 h-4 text-destructive" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

function PriorityBadge({ priority }: { priority: number }) {
  let variant: "outline" | "default" | "secondary" | "destructive";
  let label: string;
  
  switch (priority) {
    case 1:
      variant = "destructive";
      label = "عالية";
      break;
    case 2:
      variant = "default";
      label = "متوسطة";
      break;
    case 3:
    default:
      variant = "outline";
      label = "منخفضة";
      break;
  }
  
  return <Badge variant={variant}>{label}</Badge>;
}

function StatusBadge({ status }: { status: string }) {
  let variant: "outline" | "default" | "secondary";
  
  switch (status.toLowerCase()) {
    case "active":
      variant = "default";
      break;
    case "pending":
      variant = "secondary";
      break;
    default:
      variant = "outline";
      break;
  }
  
  return <Badge variant={variant}>{status}</Badge>;
}
