import { supabase } from "@/supabase";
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
      company_name: businessInfo.companyName,
      industry: businessInfo.industry,
      description: businessInfo.description,
      owner_name: businessInfo.ownerName,
      phone_number: businessInfo.phoneNumber,
      email: businessInfo.email,
      address: businessInfo.address,
      city: businessInfo.city,
      country: businessInfo.country,
      website: businessInfo.website,
      founding_date: businessInfo.foundingDate,
      annual_revenue: businessInfo.annualRevenue,
      employee_count: businessInfo.employeeCount,
      mission_statement: businessInfo.missionStatement,
      values: businessInfo.values,
      target_market: businessInfo.targetMarket,
      unique_selling_proposition: businessInfo.uniqueSellingProposition,
      strengths: businessInfo.strengths,
      weaknesses: businessInfo.weaknesses,
      opportunities: businessInfo.opportunities,
      threats: businessInfo.threats,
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
