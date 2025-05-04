
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { notification } from '@/utils/notification';
import { BusinessParams } from '@/utils/calculationUtils';

export function useGuidedInputForm() {
  const navigate = useNavigate();
  const { updateBusinessParams, businessParams } = useBusinessContext();
  
  // Initialize with current business params or defaults
  const initialParams = {
    monthlyUnits: businessParams.monthlyUnits || 1000,
    unitDirectCost: businessParams.unitDirectCost || 3500,
    monthlyFixedCost: businessParams.monthlyFixedCost || 60000,
    profitMarginPercent: businessParams.profitMarginPercent || 30,
    variableCostPercent: businessParams.variableCostPercent || 10,
    initialInvestment: businessParams.initialInvestment || 500000,
    marketingCosts: {
      marketingBudget: businessParams.marketingCosts?.marketingBudget || 120000,
      advertisingCostPercent: businessParams.marketingCosts?.advertisingCostPercent || 10,
      advertisingTaxRate: businessParams.marketingCosts?.advertisingTaxRate || 0.14,
      contentProductionCost: businessParams.marketingCosts?.contentProductionCost || 15000,
      influencerCost: businessParams.marketingCosts?.influencerCost || 30000,
      marketingTeamCost: businessParams.marketingCosts?.marketingTeamCost || 25000,
    },
    funnelDistribution: {
      tofu: businessParams.funnelDistribution?.tofu || 40,
      mofu: businessParams.funnelDistribution?.mofu || 30,
      bofu: businessParams.funnelDistribution?.bofu || 30
    }
  };
  
  const [localParams, setLocalParams] = useState<BusinessParams>(initialParams);
  const [activeTab, setActiveTab] = useState('production');
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Handle nested properties
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      
      // Ensure we have an object to spread
      const parentObj = (localParams as any)[parent] || {};
      
      setLocalParams({
        ...localParams,
        [parent]: {
          ...parentObj,
          [child]: Number(value)
        }
      });
    } else {
      setLocalParams({
        ...localParams,
        [name]: Number(value)
      });
    }
  };
  
  const handleSubmit = () => {
    try {
      // Update business params with local values
      updateBusinessParams(localParams);
      
      // Show success notification with correct parameter structure
      notification.success("تم حفظ البيانات", {
        description: "تم تحديث معلمات النشاط التجاري بنجاح"
      });
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      notification.error("خطأ في حفظ البيانات", {
        description: "حدث خطأ أثناء تحديث معلمات النشاط التجاري"
      });
    }
  };
  
  const handleCancel = () => {
    navigate('/dashboard');
  };
  
  return {
    localParams,
    activeTab,
    setActiveTab,
    handleInputChange,
    handleSubmit,
    handleCancel
  };
}
