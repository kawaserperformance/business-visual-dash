
import { useState, useEffect, useMemo } from "react";
import { Platform } from "@/features/advertising/types/budget-plan";
import { defaultPlatforms } from "@/features/advertising/constants/defaultPlatforms";

interface UsePlatformsManagerProps {
  totalBudget: number;
}

interface UsePlatformsManagerReturn {
  platforms: Platform[];
  handlePlatformSelection: (platformId: string) => void;
  handlePercentageChange: (platformId: string, value: number) => void;
  autoDistributePlatforms: () => void;
  platformDependencies: string;
}

export const usePlatformsManager = ({ totalBudget }: UsePlatformsManagerProps): UsePlatformsManagerReturn => {
  const [platforms, setPlatforms] = useState<Platform[]>(defaultPlatforms);
  
  // استخدام مصفوفة تبعيات أكثر فعالية وتجنب إعادة الحساب المستمر
  const platformDependencies = useMemo(() => {
    return platforms
      .filter(p => p.isSelected)
      .map(p => `${p.id}-${p.percentage}`)
      .join(',');
  }, [platforms]);
  
  // حساب ميزانية كل منصة بناءً على النسبة المئوية
  useEffect(() => {
    const updatedPlatforms = platforms.map(platform => {
      if (platform.isSelected) {
        const platformBudget = (platform.percentage / 100) * totalBudget;
        
        // تحديث الميزانية لكل مرحلة من مراحل القمع
        const tofuBudget = (platform.funnelStages.tofu.percentage / 100) * platformBudget;
        const mofuBudget = (platform.funnelStages.mofu.percentage / 100) * platformBudget;
        const bofuBudget = (platform.funnelStages.bofu.percentage / 100) * platformBudget;
        
        return {
          ...platform,
          budget: platformBudget,
          funnelStages: {
            tofu: { ...platform.funnelStages.tofu, budget: tofuBudget },
            mofu: { ...platform.funnelStages.mofu, budget: mofuBudget },
            bofu: { ...platform.funnelStages.bofu, budget: bofuBudget }
          }
        };
      }
      return platform;
    });
    
    setPlatforms(updatedPlatforms);
  }, [totalBudget, platformDependencies]);
  
  // وظيفة لاختيار المنصات
  const handlePlatformSelection = (platformId: string) => {
    setPlatforms(currentPlatforms => 
      currentPlatforms.map(platform => 
        platform.id === platformId 
          ? { ...platform, isSelected: !platform.isSelected } 
          : platform
      )
    );
  };
  
  // وظيفة لتغيير النسبة المئوية للمنصة
  const handlePercentageChange = (platformId: string, value: number) => {
    setPlatforms(currentPlatforms => 
      currentPlatforms.map(platform => 
        platform.id === platformId 
          ? { ...platform, percentage: value } 
          : platform
      )
    );
  };
  
  // وظيفة لتوزيع النسبة المئوية المتبقية تلقائيًا
  const autoDistributePlatforms = () => {
    const selectedPlatforms = platforms.filter(p => p.isSelected);
    if (selectedPlatforms.length === 0) return;
    
    const equalPercentage = 100 / selectedPlatforms.length;
    
    setPlatforms(currentPlatforms => 
      currentPlatforms.map(platform => 
        platform.isSelected 
          ? { ...platform, percentage: equalPercentage } 
          : platform
      )
    );
  };
  
  return {
    platforms,
    handlePlatformSelection,
    handlePercentageChange,
    autoDistributePlatforms,
    platformDependencies
  };
};
