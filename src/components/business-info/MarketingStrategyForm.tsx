import React, { useState } from "react";
import { MarketingStrategy, MarketingChannel } from "@/types/business-info";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MarketingBudgetInputs } from "./marketing/MarketingBudgetInputs";
import { MarketingChannelsList } from "./marketing/MarketingChannelsList";
import { MarketingChannelDialog } from "./marketing/MarketingChannelDialog";
import { FormHeader } from "./form-sections/FormHeader";
import { ChannelsSummary } from "./marketing/ChannelsSummary";
import { calculateMarketingStrategyCompletion } from "./form-utils/marketingCalculator";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";

interface MarketingStrategyFormProps {
  data: MarketingStrategy;
  onUpdate: (data: Partial<MarketingStrategy>) => void;
  onFieldChange?: () => void;
}

export const MarketingStrategyForm: React.FC<MarketingStrategyFormProps> = ({ 
  data, 
  onUpdate, 
  onFieldChange 
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentChannel, setCurrentChannel] = useState<MarketingChannel | null>(null);
  const [formData, setFormData] = useState<Omit<MarketingChannel, "id">>({
    name: "",
    budget: 0,
    description: "",
    expectedROI: 0,
    priority: "medium",
    status: "planned"
  });

  const { formData: marketingData, updateField } = useBusinessForm<MarketingStrategy>({
    initialData: data,
    onUpdate,
    onFieldChange
  });

  // Update function to handle the onFieldChange callback
  const handleUpdate = (updateData: Partial<MarketingStrategy>) => {
    onUpdate(updateData);
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // تأكد من وجود مصفوفة channels قبل استخدامها
  const calculateTotalChannelBudget = () => {
    return Array.isArray(marketingData.channels) 
      ? marketingData.channels.reduce((total, channel) => total + (channel.budget || 0), 0) 
      : 0;
  };

  const openAddDialog = () => {
    setCurrentChannel(null);
    setFormData({
      name: "",
      budget: 0,
      description: "",
      expectedROI: 0,
      priority: "medium",
      status: "planned"
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (channel: MarketingChannel) => {
    setCurrentChannel(channel);
    setFormData({
      name: channel.name,
      budget: channel.budget,
      description: channel.description,
      expectedROI: channel.expectedROI,
      priority: channel.priority,
      status: channel.status
    });
    setIsDialogOpen(true);
  };

  const handleSaveChannel = () => {
    // تهيئة مصفوفة جديدة والتأكد من وجود مصفوفة أصلية
    const newChannels = Array.isArray(marketingData.channels) ? [...marketingData.channels] : [];
    
    if (currentChannel) {
      // تعديل قناة موجودة
      const index = newChannels.findIndex(c => c.id === currentChannel.id);
      if (index !== -1) {
        newChannels[index] = { ...currentChannel, ...formData };
      }
    } else {
      // إضافة قناة جديدة
      newChannels.push({
        id: Date.now().toString(),
        ...formData
      });
    }
    
    updateField('channels', newChannels);
    handleUpdate({
      channels: newChannels
    });
    
    setIsDialogOpen(false);
  };

  const handleDeleteChannel = (id: string) => {
    // التأكد من وجود مصفوفة channels قبل عملية الحذف
    if (!Array.isArray(marketingData.channels)) return;
    
    const newChannels = marketingData.channels.filter(c => c.id !== id);
    updateField('channels', newChannels);
    handleUpdate({
      channels: newChannels
    });
  };

  // حساب الإجماليات مع التحقق من السلامة
  const totalChannelBudget = calculateTotalChannelBudget();
  const remainingBudget = (marketingData.marketingBudget || 0) - totalChannelBudget;

  // Calculate completion percentage
  const completionPercentage = calculateMarketingStrategyCompletion(marketingData);

  return (
    <>
      <Card>
        <FormHeader 
          title="استراتيجية التسويق" 
          completionPercentage={completionPercentage} 
          tooltipText="نسبة اكتمال معلومات استراتيجية التسويق"
        />
        <CardContent className="space-y-6">
          <MarketingBudgetInputs 
            data={marketingData} 
            onUpdate={(updatedData) => {
              handleUpdate(updatedData);
            }} 
          />
          
          {Array.isArray(marketingData.channels) && marketingData.channels.length > 0 && (
            <>
              <Separator className="my-4" />
              <ChannelsSummary 
                channels={marketingData.channels}
                marketingBudget={marketingData.marketingBudget || 0}
                remainingBudget={remainingBudget}
              />
            </>
          )}
          
          <Separator className="my-4" />
          
          <MarketingChannelsList 
            channels={Array.isArray(marketingData.channels) ? marketingData.channels : []}
            remainingBudget={remainingBudget}
            onAddChannel={openAddDialog}
            onEditChannel={openEditDialog}
            onDeleteChannel={handleDeleteChannel}
          />
        </CardContent>
      </Card>
      
      <MarketingChannelDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        currentChannel={currentChannel}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSaveChannel}
      />
    </>
  );
};
