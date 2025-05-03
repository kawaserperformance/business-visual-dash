
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { DataSyncProvider } from "@/contexts/DataSyncContext";
import AppRoutes from "@/routes";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="theme">
      <AuthProvider>
        <DataSyncProvider>
          <BusinessProvider>
            <ChartThemeProvider>
              <Router>
                <AppRoutes />
                <Toaster position="top-center" dir="rtl" />
              </Router>
            </ChartThemeProvider>
          </BusinessProvider>
        </DataSyncProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
