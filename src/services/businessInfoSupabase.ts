
import { supabase } from "@/integrations/supabase/client";
import { BusinessInformation } from "@/types/business-info";

export const getBusinessInfoFromSupabase = async (userId: string): Promise<BusinessInformation | null> => {
  try {
    const { data, error } = await supabase.rpc(
      'get_business_info', 
      { p_user_id: userId } as any
    );

    if (error) {
      console.error("Error fetching business info from Supabase:", error);
      return null;
    }

    if (data) {
      return data as BusinessInformation;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Unexpected error fetching business info:", error);
    return null;
  }
};

export const saveBusinessInfoToSupabase = async (userId: string, businessInfo: BusinessInformation): Promise<boolean> => {
  try {
    // Prepare the data for the Supabase function
    const businessInfoData = {
      company_name: businessInfo.basicInfo.businessName,
      industry: businessInfo.basicInfo.industry,
      description: businessInfo.basicInfo.description,
      owner_name: businessInfo.basicInfo.contactInfo.email,
      phone_number: businessInfo.basicInfo.contactInfo.phone,
      email: businessInfo.basicInfo.contactInfo.email,
      address: businessInfo.basicInfo.contactInfo.address,
      city: businessInfo.basicInfo.location,
      country: "Saudi Arabia",
      website: businessInfo.basicInfo.contactInfo.website,
      founding_date: businessInfo.basicInfo.foundedDate,
      annual_revenue: 0,
      employee_count: businessInfo.basicInfo.employeesCount,
      mission_statement: "",
      values: "",
      target_market: businessInfo.marketInfo.targetMarket,
      unique_selling_proposition: "",
      strengths: "",
      weaknesses: "",
      opportunities: "",
      threats: "",
    };

    const { data, error } = await supabase.rpc(
      'update_business_info',
      { 
        p_user_id: userId, 
        p_business_info: businessInfoData 
      } as any
    );

    if (error) {
      console.error("Error saving business info to Supabase:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Unexpected error saving business info:", error);
    return false;
  }
};

// Make exports compatible with existing code
export const getBusinessInfo = getBusinessInfoFromSupabase;
export const saveBusinessInfo = saveBusinessInfoToSupabase;
