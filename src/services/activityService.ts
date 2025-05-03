
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export interface ActivityLog {
  id?: string;
  action_type: string;
  title: string;
  description: string;
  related_data?: any;
  created_at?: string;
  user_id?: string;
}

/**
 * Log a new activity
 */
export const logActivity = async (activity: ActivityLog): Promise<boolean> => {
  try {
    const { user } = useAuth.getState();
    
    if (!user) {
      console.warn("Cannot log activity - user not authenticated");
      return false;
    }
    
    const { error } = await supabase
      .from('activity_logs')
      .insert({
        ...activity,
        user_id: user.id,
      });
      
    if (error) {
      console.error("Error logging activity:", error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error("Error in logActivity:", error);
    return false;
  }
};

/**
 * Fetch recent activities for the current user
 */
export const getRecentActivities = async (limit: number = 5): Promise<ActivityLog[]> => {
  try {
    const { user } = useAuth.getState();
    
    if (!user) {
      console.warn("Cannot fetch activities - user not authenticated");
      return [];
    }
    
    const { data, error } = await supabase
      .from('activity_logs')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(limit);
      
    if (error) {
      console.error("Error fetching recent activities:", error);
      return [];
    }
    
    return data || [];
  } catch (error) {
    console.error("Error in getRecentActivities:", error);
    return [];
  }
};

// Helper function to get the current auth state without hooks
// This allows our service to be used outside React components
useAuth.getState = () => {
  let user = null;
  try {
    // Try to get user from local storage
    const session = localStorage.getItem('supabase.auth.token');
    if (session) {
      const parsed = JSON.parse(session);
      user = parsed?.currentSession?.user || null;
    }
  } catch (e) {
    console.error("Failed to parse auth state:", e);
  }
  
  return { user };
};
