import React from "react";
import { Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { BusinessInfoRoutes } from "./BusinessInfoRoutes";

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
        
        {/* Business Info Routes */}
        <Route element={
          <ProtectedRoute>
            <DashboardLayout>
              {/* Adding children prop */}
              <React.Suspense fallback={<div className="p-4 text-center">جاري تحميل البيانات...</div>} />
            </DashboardLayout>
          </ProtectedRoute>
        }>
          {BusinessInfoRoutes}
        </Route>
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <DashboardLayout><Settings /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        {/* New Added Routes - All wrapped with DashboardLayout for consistency */}
        <Route path="/break-even" element={
          <ProtectedRoute>
            <DashboardLayout><BreakEven /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/marketing" element={
          <ProtectedRoute>
            <DashboardLayout><Marketing /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/ad-budget-allocation" element={
          <ProtectedRoute>
            <DashboardLayout><AdBudgetAllocation /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/business-rules" element={
          <ProtectedRoute>
            <DashboardLayout><BusinessRules /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/inventory" element={
          <ProtectedRoute>
            <DashboardLayout><Inventory /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/data-relationships" element={
          <ProtectedRoute>
            <DashboardLayout><DataRelationships /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        {/* Add the new Unified Business Edit route */}
        <Route path="/unified-business-edit" element={
          <ProtectedRoute>
            <DashboardLayout><UnifiedBusinessEdit /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        {/* New Kawaser Brand Pages */}
        <Route path="/about" element={
          <ProtectedRoute>
            <DashboardLayout><About /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/contact" element={
          <ProtectedRoute>
            <DashboardLayout><Contact /></DashboardLayout>
          </ProtectedRoute>
        } />
        
        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </React.Suspense>
  );
}
