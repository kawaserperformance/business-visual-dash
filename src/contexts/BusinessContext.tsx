
// Re-export everything from the business context
import { BusinessProvider as BusinessProviderCore, useBusinessContext } from './business/BusinessProvider';
import { useBusinessSync } from './business/BusinessSyncProvider';
import { Outlet } from 'react-router-dom';

// Enhanced BusinessProvider that wraps the core provider and includes the Outlet
export const BusinessProvider = () => {
  return (
    <BusinessProviderCore>
      <Outlet />
    </BusinessProviderCore>
  );
};

export { useBusinessContext, useBusinessSync };
export type { BusinessContextType } from './business/BusinessProvider';
