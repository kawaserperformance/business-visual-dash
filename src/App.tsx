
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { BusinessProvider } from "./contexts/BusinessContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import GuidedInput from "./pages/GuidedInput";
import BreakEven from "./pages/BreakEven";
import Costs from "./pages/Costs";
import Settings from "./pages/Settings";
import Marketing from "./pages/Marketing";
import LandingPage from "./pages/LandingPage";
import HowToUse from "./pages/HowToUse";
import BusinessInfo from "./pages/BusinessInfo";
import Auth from "./pages/Auth";
import AdvertisingBudget from "./pages/AdvertisingBudget";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthProvider>
        <BusinessProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<ProtectedRoute><Index /></ProtectedRoute>} />
              <Route path="/guided-input" element={<ProtectedRoute><GuidedInput /></ProtectedRoute>} />
              <Route path="/break-even" element={<ProtectedRoute><BreakEven /></ProtectedRoute>} />
              <Route path="/costs" element={<ProtectedRoute><Costs /></ProtectedRoute>} />
              <Route path="/marketing" element={<ProtectedRoute><Marketing /></ProtectedRoute>} />
              <Route path="/budget-planner" element={<ProtectedRoute><Navigate to="/advertising-budget" replace /></ProtectedRoute>} />
              <Route path="/ad-budget-allocation" element={<ProtectedRoute><Navigate to="/advertising-budget" replace /></ProtectedRoute>} />
              <Route path="/advertising-budget" element={<ProtectedRoute><AdvertisingBudget /></ProtectedRoute>} />
              <Route path="/how-to-use" element={<ProtectedRoute><HowToUse /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="/business-info" element={<ProtectedRoute><BusinessInfo /></ProtectedRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TooltipProvider>
        </BusinessProvider>
      </AuthProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
