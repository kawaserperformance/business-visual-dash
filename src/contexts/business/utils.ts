
import { BusinessInformation } from "@/types/business-info";

// Utility function to safely update a field in the business info
export const updateBusinessInfoField = (
  businessInfo: BusinessInformation | null,
  field: keyof BusinessInformation,
  data: any
): BusinessInformation => {
  if (!businessInfo) {
    throw new Error("Cannot update null business info");
  }
  
  return {
    ...businessInfo,
    [String(field)]: {
      ...businessInfo[field],
      ...data
    }
  };
};

// Additional utility functions for business info operations can be added here
