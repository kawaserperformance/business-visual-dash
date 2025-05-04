
import React, { memo } from "react";
import { Card } from "@/components/ui/card";
import { NavLink } from "react-router-dom";
import { NavItem } from "./NavItem";

interface BusinessSidebarProps {
  currentSection: string;
  sectionsCompletion: Record<string, number>;
  isMobile: boolean;
}

export const BusinessSidebar = memo(function BusinessSidebar({ 
  currentSection, 
  sectionsCompletion, 
  isMobile 
}: BusinessSidebarProps) {
  return (
    <Card className={`md:col-span-3 ${isMobile ? 'p-2' : 'p-4'} border-muted bg-card`}>
      <nav className="space-y-2">
        <NavItem 
          to="/business-info/summary" 
          label="الملخص العام" 
          completion={100} 
          isActive={currentSection === 'summary'} 
        />
        <NavItem 
          to="/business-info/basic-info" 
          label="المعلومات الأساسية" 
          completion={sectionsCompletion['basic-info'] || 0} 
          isActive={currentSection === 'basic-info'} 
        />
        <NavItem 
          to="/business-info/products-services" 
          label="المنتجات والخدمات" 
          completion={sectionsCompletion['products-services'] || 0} 
          isActive={currentSection === 'products-services'} 
        />
        <NavItem 
          to="/business-info/market-info" 
          label="بيانات السوق" 
          completion={sectionsCompletion['market-info'] || 0} 
          isActive={currentSection === 'market-info'} 
        />
        <NavItem 
          to="/business-info/financial-plan" 
          label="التخطيط المالي" 
          completion={sectionsCompletion['financial-plan'] || 0} 
          isActive={currentSection === 'financial-plan'} 
        />
        <NavItem 
          to="/business-info/marketing-strategy" 
          label="استراتيجية التسويق" 
          completion={sectionsCompletion['marketing-strategy'] || 0} 
          isActive={currentSection === 'marketing-strategy'} 
        />
        <NavItem 
          to="/business-info/key-performance-indicators" 
          label="مؤشرات الأداء الرئيسية" 
          completion={100} 
          isActive={currentSection === 'key-performance-indicators'} 
        />
      </nav>
      
      <div className="mt-6 p-3 bg-background rounded-md text-xs text-muted-foreground">
        <h4 className="font-medium mb-2">ترابط البيانات</h4>
        <p className="mb-2">البيانات التي تدخلها في كل قسم ترتبط وتؤثر على بقية الأقسام.</p>
        <NavLink to="/data-relationships" className="text-primary hover:underline block text-center mt-3">
          عرض مخطط العلاقات
        </NavLink>
      </div>
    </Card>
  );
});
