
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
const BusinessInfoKPI = React.lazy(() => import("@/pages/business-info/BusinessInfoKPI"));

export const BusinessInfoRoutes = (
  <>
    <Route path="/business-info" element={<BusinessInfoLayout />}>
      <Route path="summary" element={<BusinessInfoSummary />} />
      <Route path="basic-info" element={<BusinessInfoBasic />} />
      <Route path="products-services" element={<BusinessInfoProducts />} />
      <Route path="market-info" element={<BusinessInfoMarket />} />
      <Route path="financial-plan" element={<BusinessInfoFinancial />} />
      <Route path="marketing-strategy" element={<BusinessInfoMarketing />} />
      <Route path="key-performance-indicators" element={<BusinessInfoKPI />} />
    </Route>
  </>
);
