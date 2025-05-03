
import React from "react";
import { Route } from "react-router-dom";
import { BusinessInfoLayout } from "@/components/business-info/BusinessInfoLayout";

// Import each section component
const BusinessInfoSummary = React.lazy(() => import("@/pages/business-info/BusinessInfoSummary"));
const BusinessInfoBasic = React.lazy(() => import("@/pages/business-info/BusinessInfoBasic"));
const BusinessInfoProducts = React.lazy(() => import("@/pages/business-info/BusinessInfoProducts"));
const BusinessInfoMarket = React.lazy(() => import("@/pages/business-info/BusinessInfoMarket"));
const BusinessInfoFinancial = React.lazy(() => import("@/pages/business-info/BusinessInfoFinancial"));
const BusinessInfoMarketing = React.lazy(() => import("@/pages/business-info/BusinessInfoMarketing"));

export const BusinessInfoRoutes = (
  <Route path="/business-info" element={<BusinessInfoLayout />}>
    <Route path="/business-info/summary" element={<BusinessInfoSummary />} />
    <Route path="/business-info/basic-info" element={<BusinessInfoBasic />} />
    <Route path="/business-info/products-services" element={<BusinessInfoProducts />} />
    <Route path="/business-info/market-info" element={<BusinessInfoMarket />} />
    <Route path="/business-info/financial-plan" element={<BusinessInfoFinancial />} />
    <Route path="/business-info/marketing-strategy" element={<BusinessInfoMarketing />} />
  </Route>
);
