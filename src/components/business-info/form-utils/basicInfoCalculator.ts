
import { BasicInfo } from "@/types/business-info";

export const calculateBasicInfoCompletion = (data: BasicInfo): number => {
  let completedFields = 0;
  let totalFields = 0;
  
  // Check main fields
  const mainFields = ['businessName', 'industry', 'description', 'businessType', 'foundedYear', 'location'];
  
  for (const field of mainFields) {
    totalFields++;
    if (data[field as keyof typeof data] && String(data[field as keyof typeof data]).trim() !== '') {
      completedFields++;
    }
  }
  
  // Check contact info fields
  const contactFields = ['email', 'phone', 'website', 'address'];
  
  for (const field of contactFields) {
    totalFields++;
    if (data.contactInfo && data.contactInfo[field as keyof typeof data.contactInfo] && 
        String(data.contactInfo[field as keyof typeof data.contactInfo]).trim() !== '') {
      completedFields++;
    }
  }
  
  return Math.round((completedFields / totalFields) * 100);
};
