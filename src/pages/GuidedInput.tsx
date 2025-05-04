
import React from 'react';
import { useGuidedInputForm } from '@/hooks/useGuidedInputForm';
import { GuidedInputForm } from '@/components/guided-input/GuidedInputForm';

export default function GuidedInput() {
  const {
    localParams,
    activeTab,
    setActiveTab,
    handleInputChange,
    handleSubmit,
    handleCancel
  } = useGuidedInputForm();
  
  return (
    <div className="container mx-auto py-10">
      <GuidedInputForm
        localParams={localParams}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        handleCancel={handleCancel}
      />
    </div>
  );
}
