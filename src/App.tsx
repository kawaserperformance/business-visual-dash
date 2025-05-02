
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import GuidedInput from "./pages/GuidedInput";
import BreakEven from "./pages/BreakEven";
import Costs from "./pages/Costs";
import Settings from "./pages/Settings";
import Marketing from "./pages/Marketing";
import LandingPage from "./pages/LandingPage";
import BudgetPlanner from "./pages/BudgetPlanner";
import HowToUse from "./pages/HowToUse";
import AdBudgetAllocation from "./pages/AdBudgetAllocation";
import BusinessInfo from "./pages/BusinessInfo";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Index />} />
          <Route path="/guided-input" element={<GuidedInput />} />
          <Route path="/break-even" element={<BreakEven />} />
          <Route path="/costs" element={<Costs />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/budget-planner" element={<BudgetPlanner />} />
          <Route path="/ad-budget-allocation" element={<AdBudgetAllocation />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/business-info" element={<BusinessInfo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
