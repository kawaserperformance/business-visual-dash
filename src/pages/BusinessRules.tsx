import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PlusIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BusinessRule } from '@/types/business-info';
import { BusinessRulesList } from '@/components/business-rules/BusinessRulesList';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { toast } from '@/components/ui/use-toast';

export default function BusinessRules() {
  const { businessInfo, updateBusinessInfo } = useBusinessContext();
  
  // Define state for rules list
  const [rules, setRules] = useState<BusinessRule[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentRule, setCurrentRule] = useState<BusinessRule | null>(null);
  const [formData, setFormData] = useState<Omit<BusinessRule, 'id' | 'dateCreated' | 'dateUpdated'>>({
    title: '',
    description: '',
    category: 'general',
    priority: 3,
    status: 'active',
    affects: [],
  });

  // Initialize rules from business info
  useEffect(() => {
    if (businessInfo && businessInfo.businessRules) {
      // Handle businessRules correctly as an array
      setRules(Array.isArray(businessInfo.businessRules) 
        ? businessInfo.businessRules 
        : []);
    }
  }, [businessInfo]);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle select input changes
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: name === 'priority' ? parseInt(value) : value }));
  };

  // Open dialog for adding a new rule
  const handleAddRule = () => {
    setCurrentRule(null);
    setFormData({
      title: '',
      description: '',
      category: 'general',
      priority: 3,
      status: 'active',
      affects: [],
    });
    setIsDialogOpen(true);
  };

  // Open dialog for editing an existing rule
  const handleEditRule = (rule: BusinessRule) => {
    setCurrentRule(rule);
    setFormData({
      title: rule.title,
      description: rule.description,
      category: rule.category,
      priority: rule.priority,
      status: rule.status,
      affects: rule.affects,
    });
    setIsDialogOpen(true);
  };

  // Save a rule (add new or update existing)
  const handleSaveRule = () => {
    if (!formData.title.trim()) {
      toast({
        title: 'حقل العنوان مطلوب',
        description: 'يرجى إدخال عنوان القاعدة',
        variant: 'destructive',
      });
      return;
    }

    let updatedRules: BusinessRule[] = [];

    if (currentRule) {
      // Update existing rule
      updatedRules = rules.map((rule) =>
        rule.id === currentRule.id
          ? {
              ...rule,
              ...formData,
              dateUpdated: new Date().toISOString(),
            }
          : rule
      );
    } else {
      // Add new rule
      const newRule: BusinessRule = {
        id: `rule-${Date.now()}`,
        ...formData,
        dateCreated: new Date().toISOString(),
      };
      updatedRules = [...rules, newRule];
    }

    // Update business info with array of rules
    updateBusinessInfo('businessRules', updatedRules);
    setRules(updatedRules);
    setIsDialogOpen(false);

    toast({
      title: currentRule ? 'تم تحديث القاعدة' : 'تمت إضافة القاعدة',
      description: currentRule
        ? 'تم تحديث قاعدة العمل بنجاح'
        : 'تمت إضافة قاعدة العمل بنجاح',
    });
  };

  // Delete a rule
  const handleDeleteRule = (id: string) => {
    const updatedRules = rules.filter((rule) => rule.id !== id);
    updateBusinessInfo('businessRules', updatedRules);
    setRules(updatedRules);

    toast({
      title: 'تم حذف القاعدة',
      description: 'تم حذف قاعدة العمل بنجاح',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">قواعد العمل</h1>
          <p className="text-muted-foreground mt-2">
            إدارة قواعد وسياسات العمل الخاصة بنشاطك التجاري
          </p>
        </div>
        <Button onClick={handleAddRule}>
          <PlusIcon className="mr-2 h-4 w-4" /> إضافة قاعدة عمل
        </Button>
      </div>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>قواعد العمل</CardTitle>
        </CardHeader>
        <CardContent>
          <BusinessRulesList
            businessRules={rules}
            onEdit={handleEditRule}
            onDelete={handleDeleteRule}
          />
        </CardContent>
      </Card>

      {/* Rule Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {currentRule ? 'تعديل قاعدة العمل' : 'إضافة قاعدة عمل جديدة'}
            </DialogTitle>
            <DialogDescription>
              أدخل تفاصيل قاعدة العمل وقم بتحديد الأولوية والحالة
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">العنوان</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">التصنيف</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => handleSelectChange('category', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر التصنيف" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="general">عام</SelectItem>
                      <SelectItem value="financial">مالي</SelectItem>
                      <SelectItem value="operational">تشغيلي</SelectItem>
                      <SelectItem value="customer">خدمة العملاء</SelectItem>
                      <SelectItem value="compliance">امتثال</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">الوصف</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="priority">الأولوية</Label>
                <Select
                  value={String(formData.priority)}
                  onValueChange={(value) => handleSelectChange('priority', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الأولوية" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="1">عالية</SelectItem>
                      <SelectItem value="2">متوسطة</SelectItem>
                      <SelectItem value="3">منخفضة</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">الحالة</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleSelectChange('status', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الحالة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="active">نشط</SelectItem>
                      <SelectItem value="pending">قيد المراجعة</SelectItem>
                      <SelectItem value="draft">مسودة</SelectItem>
                      <SelectItem value="inactive">غير نشط</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              إلغاء
            </Button>
            <Button type="submit" onClick={handleSaveRule}>
              {currentRule ? 'حفظ التغييرات' : 'إضافة القاعدة'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
