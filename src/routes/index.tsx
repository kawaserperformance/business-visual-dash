
import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { BusinessInfoRoutes } from "./BusinessInfoRoutes";
import { BusinessProvider } from "@/contexts/BusinessContext";

// Import your pages here - using React.lazy for code splitting
const Index = React.lazy(() => import("@/pages/Index"));
const Costs = React.lazy(() => import("@/pages/Costs"));
const Settings = React.lazy(() => import("@/pages/Settings"));
const Auth = React.lazy(() => import("@/pages/Auth"));
const NotFound = React.lazy(() => import("@/pages/NotFound"));

// Import additional pages
const BreakEven = React.lazy(() => import("@/pages/BreakEven"));
const Marketing = React.lazy(() => import("@/pages/Marketing"));
const AdBudgetAllocation = React.lazy(() => import("@/pages/AdBudgetAllocation"));
const BusinessRules = React.lazy(() => import("@/pages/BusinessRules"));
const Inventory = React.lazy(() => import("@/pages/Inventory"));
const DataRelationships = React.lazy(() => import("@/pages/DataRelationships"));
const UnifiedBusinessEdit = React.lazy(() => import("@/pages/UnifiedBusinessEdit"));

// Import new Kawaser pages
const About = React.lazy(() => import("@/pages/About"));
const Contact = React.lazy(() => import("@/pages/Contact"));

export default function AppRoutes() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center">جاري التحميل...</div>}>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        
        {/* Protected Routes - All wrapped in single BusinessProvider */}
        <Route element={<BusinessProvider />}>
          {/* Dashboard Layout */}
          <Route element={
            <ProtectedRoute>
              <DashboardLayout>
                <Outlet />
              </DashboardLayout>
            </ProtectedRoute>
          }>
            {/* Main pages */}
            <Route path="/" element={<Index />} />
            <Route path="/costs" element={<Costs />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* Business Info Routes */}
            {BusinessInfoRoutes}
            
            {/* Analysis pages */}
            <Route path="/break-even" element={<BreakEven />} />
            <Route path="/marketing" element={<Marketing />} />
            <Route path="/ad-budget-allocation" element={<AdBudgetAllocation />} />
            
            {/* Management pages */}
            <Route path="/business-rules" element={<BusinessRules />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/data-relationships" element={<DataRelationships />} />
            
            {/* Business Edit */}
            <Route path="/unified-business-edit" element={<UnifiedBusinessEdit />} />
            
            {/* Additional pages */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Route>
        
        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </React.Suspense>
  );
}
