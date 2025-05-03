
import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

// Import your pages here
const Index = React.lazy(() => import("@/pages/Index"));
const Costs = React.lazy(() => import("@/pages/Costs"));
const BusinessInfo = React.lazy(() => import("@/pages/BusinessInfo"));
const Settings = React.lazy(() => import("@/pages/Settings"));
const Auth = React.lazy(() => import("@/pages/Auth"));
const NotFound = React.lazy(() => import("@/pages/NotFound"));

export default function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <React.Suspense fallback={<div className="p-8 text-center">جاري التحميل...</div>}>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        
        {/* Protected Routes */}
        {isAuthenticated ? (
          <>
            <Route path="/" element={<DashboardLayout><Index /></DashboardLayout>} />
            <Route path="/costs" element={<DashboardLayout><Costs /></DashboardLayout>} />
            <Route path="/business-info" element={<DashboardLayout><BusinessInfo /></DashboardLayout>} />
            <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
          </>
        ) : (
          <Route path="/*" element={<Auth />} />
        )}
        
        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </React.Suspense>
  );
}
