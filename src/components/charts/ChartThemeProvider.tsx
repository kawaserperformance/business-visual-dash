
import React, { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { PieChart, BarChart, LineChart, ResponsiveContainer } from "recharts";

// Chart theme colors with improved contrast
export const chartColors = {
  primary: ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"],
  secondary: ["#7c3aed", "#8b5cf6", "#a78bfa", "#c4b5fd", "#ddd6fe"],
  accent: ["#0ea5e9", "#38bdf8", "#7dd3fc", "#bae6fd", "#e0f2fe"],
  success: ["#10b981", "#34d399", "#6ee7b7", "#a7f3d0", "#d1fae5"],
  warning: ["#f59e0b", "#fbbf24", "#fcd34d", "#fde68a", "#fef3c7"],
  danger: ["#ef4444", "#f87171", "#fca5a5", "#fecaca", "#fee2e2"],
  // Gradients for filled areas (with improved contrast)
  gradients: {
    blue: ["#2563eb", "#60a5fa"],
    purple: ["#7c3aed", "#a78bfa"],
    cyan: ["#0ea5e9", "#7dd3fc"],
    green: ["#10b981", "#6ee7b7"],
    amber: ["#f59e0b", "#fcd34d"],
    red: ["#ef4444", "#fca5a5"],
  }
};

type ChartTheme = {
  colors: typeof chartColors;
  isDarkMode: boolean;
};

const initialTheme: ChartTheme = {
  colors: chartColors,
  isDarkMode: false,
};

const ChartThemeContext = createContext<ChartTheme>(initialTheme);

export const useChartTheme = () => useContext(ChartThemeContext);

export interface ChartThemeProviderProps {
  children: ReactNode;
  isDarkMode?: boolean;
}

export const ChartThemeProvider: React.FC<ChartThemeProviderProps> = ({
  children,
  isDarkMode = false,
}) => {
  // Detect system dark mode preference and window resize
  const [systemDarkMode, setSystemDarkMode] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
  
  useEffect(() => {
    // Detect system dark mode
    if (typeof window !== 'undefined') {
      const darkModeMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      setSystemDarkMode(darkModeMediaQuery.matches);
      
      // Listen for changes
      const handleDarkModeChange = (e: MediaQueryListEvent) => setSystemDarkMode(e.matches);
      darkModeMediaQuery.addEventListener('change', handleDarkModeChange);
      
      // Handle window resize for responsive adjustments
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener('resize', handleResize);
      
      return () => {
        darkModeMediaQuery.removeEventListener('change', handleDarkModeChange);
        window.removeEventListener('resize', handleResize);
      };
    }
    return undefined;
  }, []);
  
  const effectiveDarkMode = isDarkMode || systemDarkMode;
  
  const theme: ChartTheme = {
    colors: chartColors,
    isDarkMode: effectiveDarkMode,
  };

  return (
    <ChartThemeContext.Provider value={theme}>
      {children}
    </ChartThemeContext.Provider>
  );
};

// Custom tooltip component that follows the design system with RTL support
export const CustomTooltip = ({ 
  active, 
  payload, 
  label, 
  formatter,
  labelFormatter,
  className 
}: any) => {
  if (active && payload && payload.length) {
    // Detect if we're on a small screen
    const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
    
    return (
      <div className={`
        bg-white dark:bg-gray-800 p-1.5 md:p-3 border rounded-lg shadow-lg text-xs md:text-sm
        backdrop-blur-sm border-gray-200 dark:border-gray-700 z-50 max-w-[90vw] md:max-w-xs
        dir-rtl
        ${className}
      `}>
        {label && <p className="font-semibold mb-1 truncate">
          {labelFormatter ? labelFormatter(label) : label}
        </p>}
        <div className="max-h-[150px] overflow-y-auto">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center gap-1 md:gap-2 py-0.5">
              <div 
                className="w-2 h-2 md:w-3 md:h-3 rounded-full" 
                style={{ backgroundColor: entry.color || entry.fill }}
              />
              <span className="font-medium whitespace-nowrap">
                {entry.name}:
              </span>
              <span className="truncate">
                {formatter ? formatter(entry.value, entry.name) : entry.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

// Fixed version of the GradientPack component with proper validation and error handling
export const GradientPack = ({ id, colors }: { id: string, colors: string[] }) => {
  // Check if colors array exists and has the required elements before accessing them
  if (!colors || colors.length < 2) {
    console.warn(`Invalid gradient colors for ${id}, using fallback colors`);
    // Provide fallback colors if the colors array is invalid
    return (
      <>
        <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity={0.2} />
        </linearGradient>
        <linearGradient id={`${id}-gradient-stroke`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity={0.8} />
        </linearGradient>
      </>
    );
  }
  
  return (
    <>
      <linearGradient id={`${id}-gradient`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={colors[0]} stopOpacity={0.8} />
        <stop offset="100%" stopColor={colors[1]} stopOpacity={0.2} />
      </linearGradient>
      <linearGradient id={`${id}-gradient-stroke`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={colors[0]} stopOpacity={1} />
        <stop offset="100%" stopColor={colors[1]} stopOpacity={0.8} />
      </linearGradient>
    </>
  );
};

export const ModernChartContainer: React.FC<{
  children: React.ReactElement;
  title?: string;
  height?: number | string;
  className?: string;
}> = ({ children, title, height = 300, className }) => {
  return (
    <div className={`bg-white dark:bg-gray-900 rounded-xl shadow-md p-3 md:p-5 ${className}`}>
      {title && <h3 className="text-md md:text-lg font-semibold mb-2 md:mb-4 text-right">{title}</h3>}
      <div style={{ height: height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartThemeProvider;
