
import React from "react";
import { Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

// Import your pages here
const Index = React.lazy(() => import("@/pages/Index"));
const Costs = React.lazy(() => import("@/pages/Costs"));
const BusinessInfo = React.lazy(() => import("@/pages/BusinessInfo"));
const Settings = React.lazy(() => import("@/pages/Settings"));
const Auth = React.lazy(() => import("@/pages/Auth"));
const NotFound = React.lazy(() => import("@/pages/NotFound"));

export default function AppRoutes() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center">جاري التحميل...</div>}>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        
        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <DashboardLayout><Index /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/costs" element={
          <ProtectedRoute>
            <DashboardLayout><Costs /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/business-info" element={
          <ProtectedRoute>
            <DashboardLayout><BusinessInfo /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <DashboardLayout><Settings /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </React.Suspense>
  );
}
