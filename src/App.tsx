
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { DataSyncProvider } from "@/contexts/DataSyncContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import AppRoutes from "@/routes";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";

function App() {
  return (
    <Router>
      <ThemeProvider defaultTheme="light" storageKey="theme">
        <AuthProvider>
          <DataSyncProvider>
            <BusinessProvider>
              <NotificationProvider>
                <ChartThemeProvider>
                  <AppRoutes />
                  <Toaster position="top-center" dir="rtl" />
                </ChartThemeProvider>
              </NotificationProvider>
            </BusinessProvider>
          </DataSyncProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
