
import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardHeader } from "./DashboardHeader";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  // Track sidebar state with localStorage persistence
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  
  // Check for mobile screens and adjust sidebar accordingly
  useEffect(() => {
    const checkIfMobile = () => {
      const isMobileDevice = window.innerWidth < 768;
      setIsMobile(isMobileDevice);
      
      // Auto-close sidebar on mobile
      if (isMobileDevice && sidebarOpen) {
        setSidebarOpen(false);
      }
      
      // Try to restore sidebar state from localStorage on desktop
      if (!isMobileDevice) {
        const savedSidebarState = localStorage.getItem('dashboardSidebarState');
        if (savedSidebarState !== null) {
          setSidebarOpen(savedSidebarState === 'open');
        }
      }
    };
    
    // Initial check
    checkIfMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkIfMobile);
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);
  
  // Save sidebar state to localStorage when it changes
  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem('dashboardSidebarState', sidebarOpen ? 'open' : 'closed');
    }
  }, [sidebarOpen, isMobile]);

  return (
    <div className="min-h-screen flex flex-col bg-custom-white">
      <DashboardHeader setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar open={sidebarOpen} />
        <main className="flex-1 overflow-y-auto p-3 md:p-6 bg-custom-white/95 backdrop-blur-sm">
          <div className="container mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
