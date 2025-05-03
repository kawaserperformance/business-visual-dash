
import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { ChevronRight, RefreshCw } from "lucide-react";
import { getRecentActivities, ActivityLog } from "@/services/activityService";
import { useAuth } from "@/contexts/AuthContext";
import { formatDistanceToNow } from "date-fns";
import { ar } from "date-fns/locale";

export function RecentActivity() {
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { isAuthenticated } = useAuth();

  // Format relative time in Arabic
  const formatTimeAgo = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { 
        addSuffix: true,
        locale: ar 
      });
    } catch (e) {
      return "منذ وقت غير محدد";
    }
  };

  // Get activity route based on action type
  const getActivityRoute = (activity: ActivityLog) => {
    switch (activity.action_type) {
      case "costs_updated":
        return "/costs";
      case "marketing_updated":
        return "/marketing";
      case "business_info_updated":
        return "/business-info";
      case "budget_created":
      case "budget_updated":
        return "/ad-budget";
      case "business_data_saved":
        return "/";
      default:
        return "/";
    }
  };

  // Load activities
  const loadActivities = async () => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    try {
      const data = await getRecentActivities(5);
      setActivities(data);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadActivities();
  }, [isAuthenticated]);

  // Refresh activities
  const handleRefresh = () => {
    setIsRefreshing(true);
    loadActivities();
  };

  // Fallback for no activities or not authenticated
  const renderEmptyState = () => {
    if (!isAuthenticated) {
      return (
        <div className="text-center py-6">
          <p className="text-muted-foreground">قم بتسجيل الدخول لعرض النشاط الأخير</p>
        </div>
      );
    }
    
    return (
      <div className="text-center py-6">
        <p className="text-muted-foreground">لا يوجد نشاط حديث</p>
      </div>
    );
  };

  // Loading state
  const renderLoadingState = () => (
    <div className="space-y-4">
      {Array(3).fill(0).map((_, index) => (
        <div key={index} className="flex justify-between items-center border-b pb-2">
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-40" />
          </div>
          <Skeleton className="h-3 w-16" />
        </div>
      ))}
    </div>
  );

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base md:text-xl">النشاط الأخير</CardTitle>
        {isAuthenticated && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0" 
            onClick={handleRefresh} 
            disabled={isLoading || isRefreshing}
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="sr-only">تحديث</span>
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          renderLoadingState()
        ) : activities.length > 0 ? (
          <div className="space-y-4">
            {activities.map((activity) => (
              <Link 
                key={activity.id} 
                to={getActivityRoute(activity)}
                className="flex justify-between items-center border-b pb-2 hover:bg-muted/30 px-1 rounded transition-colors"
              >
                <div className="space-y-1">
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm text-muted-foreground">
                    {activity.created_at ? formatTimeAgo(activity.created_at) : ""}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          renderEmptyState()
        )}
      </CardContent>
    </Card>
  );
}
