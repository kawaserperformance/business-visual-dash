
import React, { createContext, useContext } from 'react';
import { BusinessSyncContextType } from './types';

const BusinessSyncContext = createContext<BusinessSyncContextType | undefined>(undefined);

export const useBusinessSync = () => {
  const context = useContext(BusinessSyncContext);
  
  if (context === undefined) {
    throw new Error("useBusinessSync must be used within a BusinessSyncProvider");
  }
  
  return context;
};

export default BusinessSyncContext;
