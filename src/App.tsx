
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import LandingPage from "./pages/LandingPage";
import Auth from "./pages/Auth";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { AuthProvider } from "./contexts/AuthContext";
import { BusinessContextProvider } from "./contexts/BusinessContext";
import BusinessInfo from "./pages/BusinessInfo";
import ChartThemeProvider from "./components/charts/ChartThemeProvider";
import BreakEven from "./pages/BreakEven";
import Costs from "./pages/Costs";
import Marketing from "./pages/Marketing";
import BudgetPlanner from "./pages/BudgetPlanner";
import AdvertisingBudget from "./pages/AdvertisingBudget";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";
import HowToUse from "./pages/HowToUse";
import Index from "./pages/Index";
import "./App.css";
import GuidedInput from "./pages/GuidedInput";
import AdBudgetAllocation from "./pages/AdBudgetAllocation";

function App() {
  return (
    <ChartThemeProvider>
      <AuthProvider>
        <BusinessContextProvider>
          <Toaster />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<Auth />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Index />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/business-info"
                element={
                  <ProtectedRoute>
                    <BusinessInfo />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/guided-input"
                element={
                  <ProtectedRoute>
                    <GuidedInput />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/break-even"
                element={
                  <ProtectedRoute>
                    <BreakEven />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/costs"
                element={
                  <ProtectedRoute>
                    <Costs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/marketing"
                element={
                  <ProtectedRoute>
                    <Marketing />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/budget-planner"
                element={
                  <ProtectedRoute>
                    <BudgetPlanner />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/advertising-budget"
                element={
                  <ProtectedRoute>
                    <AdvertisingBudget />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ad-budget-allocation"
                element={
                  <ProtectedRoute>
                    <AdBudgetAllocation />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/how-to-use"
                element={
                  <ProtectedRoute>
                    <HowToUse />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </BusinessContextProvider>
      </AuthProvider>
    </ChartThemeProvider>
  );
}

export default App;
