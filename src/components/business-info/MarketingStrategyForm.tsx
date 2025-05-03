
import React, { useState } from "react";
import { MarketingStrategy, MarketingChannel } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MarketingBudgetInputs } from "./marketing/MarketingBudgetInputs";
import { MarketingChannelsList } from "./marketing/MarketingChannelsList";
import { MarketingChannelDialog } from "./marketing/MarketingChannelDialog";

interface MarketingStrategyFormProps {
  data: MarketingStrategy;
  onUpdate: (data: Partial<MarketingStrategy>) => void;
}

export const MarketingStrategyForm: React.FC<MarketingStrategyFormProps> = ({ data, onUpdate }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentChannel, setCurrentChannel] = useState<MarketingChannel | null>(null);
  const [formData, setFormData] = useState<Omit<MarketingChannel, "id">>({
    name: "",
    budget: 0,
    description: ""
  });

  const calculateTotalChannelBudget = () => {
    return data.channels.reduce((total, channel) => total + channel.budget, 0);
  };

  const openAddDialog = () => {
    setCurrentChannel(null);
    setFormData({
      name: "",
      budget: 0,
      description: ""
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (channel: MarketingChannel) => {
    setCurrentChannel(channel);
    setFormData({
      name: channel.name,
      budget: channel.budget,
      description: channel.description
    });
    setIsDialogOpen(true);
  };

  const handleSaveChannel = () => {
    const newChannels = [...data.channels];
    
    if (currentChannel) {
      // Edit existing channel
      const index = newChannels.findIndex(c => c.id === currentChannel.id);
      if (index !== -1) {
        newChannels[index] = { ...currentChannel, ...formData };
      }
    } else {
      // Add new channel
      newChannels.push({
        id: Date.now().toString(),
        ...formData
      });
    }
    
    onUpdate({
      channels: newChannels
    });
    
    setIsDialogOpen(false);
  };

  const handleDeleteChannel = (id: string) => {
    const newChannels = data.channels.filter(c => c.id !== id);
    onUpdate({
      channels: newChannels
    });
  };

  const totalChannelBudget = calculateTotalChannelBudget();
  const remainingBudget = data.marketingBudget - totalChannelBudget;

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>استراتيجية التسويق</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <MarketingBudgetInputs data={data} onUpdate={onUpdate} />
          
          <Separator className="my-4" />
          
          <MarketingChannelsList 
            channels={data.channels}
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
