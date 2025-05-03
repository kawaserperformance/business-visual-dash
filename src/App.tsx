
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "@/pages/Index";
import Costs from "@/pages/Costs";
import BreakEven from "@/pages/BreakEven";
import Marketing from "@/pages/Marketing";
import AdvertisingBudget from "@/pages/AdvertisingBudget";
import AdBudgetAllocation from "@/pages/AdBudgetAllocation";
import DataRelationships from "@/pages/DataRelationships";
import BusinessInfo from "@/pages/BusinessInfo";
import BusinessRules from "@/pages/BusinessRules";
import Inventory from "@/pages/Inventory";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/NotFound";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import { BusinessProvider } from "@/contexts/BusinessContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Auth from "@/pages/Auth";
import LandingPage from "@/pages/LandingPage";
import { AuthProvider } from "@/contexts/AuthContext";
import "@/App.css";

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider defaultTheme="light">
          <BusinessProvider>
            <Routes>
              <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
              <Route path="/costs" element={<ProtectedRoute><Costs /></ProtectedRoute>} />
              <Route path="/break-even" element={<ProtectedRoute><BreakEven /></ProtectedRoute>} />
              <Route path="/marketing" element={<ProtectedRoute><Marketing /></ProtectedRoute>} />
              <Route path="/advertising-budget" element={<ProtectedRoute><AdvertisingBudget /></ProtectedRoute>} />
              <Route path="/ad-budget-allocation" element={<ProtectedRoute><AdBudgetAllocation /></ProtectedRoute>} />
              <Route path="/data-relationships" element={<ProtectedRoute><DataRelationships /></ProtectedRoute>} />
              <Route path="/business-info" element={<ProtectedRoute><BusinessInfo /></ProtectedRoute>} />
              <Route path="/business-rules" element={<ProtectedRoute><BusinessRules /></ProtectedRoute>} />
              <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/landing" element={<LandingPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster position="bottom-center" richColors />
          </BusinessProvider>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
