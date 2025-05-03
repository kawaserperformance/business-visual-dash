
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
  const [isTablet, setIsTablet] = useState(false);
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
  
  // Check for different screen sizes and adjust layout accordingly
  useEffect(() => {
    const checkScreenSize = () => {
      const windowWidth = window.innerWidth;
      setScreenWidth(windowWidth);
      
      // Set screen size flags
      const isMobileScreen = windowWidth < 640;
      const isTabletScreen = windowWidth >= 640 && windowWidth < 1024;
      
      setIsMobile(isMobileScreen);
      setIsTablet(isTabletScreen);
      
      // Auto-close sidebar on mobile
      if (isMobileScreen && sidebarOpen) {
        setSidebarOpen(false);
      }
      
      // Try to restore sidebar state from localStorage on larger screens
      if (windowWidth >= 1024) {
        const savedSidebarState = localStorage.getItem('dashboardSidebarState');
        if (savedSidebarState !== null) {
          setSidebarOpen(savedSidebarState === 'open');
        }
      }
    };
    
    // Initial check
    checkScreenSize();
    
    // Add resize listener
    window.addEventListener('resize', checkScreenSize);
    
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);
  
  // Save sidebar state to localStorage when it changes
  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem('dashboardSidebarState', sidebarOpen ? 'open' : 'closed');
    }
  }, [sidebarOpen, isMobile]);

  // Calculate content padding based on screen size
  const getContentPadding = () => {
    if (isMobile) return "p-2";
    if (isTablet) return "p-4";
    return "p-6";
  };

  return (
    <div className="min-h-screen flex flex-col bg-custom-white">
      <DashboardHeader 
        heading="لوحة التحكم" 
        setSidebarOpen={setSidebarOpen} 
        sidebarOpen={sidebarOpen} 
      />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar open={sidebarOpen} />
        <main className={`flex-1 overflow-y-auto ${getContentPadding()} bg-custom-white/95 backdrop-blur-sm`}>
          <div className="container mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
