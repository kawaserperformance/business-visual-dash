
import React, { createContext, useContext, ReactNode } from "react";
import { useTheme } from "@/components/theme-provider";
import { Tooltip } from "recharts";

// تحديد نظام ألوان محسن مع تباين أفضل للوضوح
export const chartColors = {
  primary: ["#3b82f6", "#60a5fa", "#93c5fd"],
  secondary: ["#0ea5e9", "#38bdf8", "#7dd3fc"],
  accent: ["#8b5cf6", "#a78bfa", "#c4b5fd"],
  success: ["#10b981", "#34d399", "#6ee7b7"],
  warning: ["#f59e0b", "#fbbf24", "#fcd34d"],
  danger: ["#ef4444", "#f87171", "#fca5a5"],
};

// Define gradient colors with improved contrast
const gradients = {
  blue: ["#3b82f6", "#93c5fd"],
  teal: ["#0d9488", "#5eead4"],
  purple: ["#8b5cf6", "#c4b5fd"],
  green: ["#10b981", "#6ee7b7"],
  yellow: ["#f59e0b", "#fcd34d"],
  red: ["#ef4444", "#fca5a5"],
};

// Context structure
type ChartThemeContextType = {
  colors: {
    primary: string[];
    secondary: string[];
    accent: string[];
    success: string[];
    warning: string[];
    danger: string[];
    gradients: {
      blue: string[];
      teal: string[];
      purple: string[];
      green: string[];
      yellow: string[];
      red: string[];
    };
  };
  isDarkMode: boolean;
};

// Create the context
const ChartThemeContext = createContext<ChartThemeContextType | undefined>(undefined);

// Custom hook to use the context
export const useChartTheme = () => {
  const context = useContext(ChartThemeContext);
  
  if (context === undefined) {
    throw new Error("useChartTheme must be used within a ChartThemeProvider");
  }
  
  return context;
};

// Provider component
interface ChartThemeProviderProps {
  children: ReactNode;
}

export const GradientPack: React.FC<{
  id: string;
  colors: string[];
}> = ({ id, colors }) => {
  return (
    <linearGradient id={id + "-gradient"} x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor={colors[0]} stopOpacity={0.8} />
      <stop offset="95%" stopColor={colors[1] || colors[0]} stopOpacity={0.2} />
    </linearGradient>
  );
};

// Container wrapper for modern charts
export const ModernChartContainer: React.FC<{
  children: ReactNode;
  title?: string;
  className?: string;
}> = ({ children, title, className = "" }) => {
  return (
    <div className={`w-full h-full ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      {children}
    </div>
  );
};

// Custom tooltip component with improved contrast
export interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: any;
  formatter?: (value: any, name?: string) => string;
  labelFormatter?: (label: any) => string;
}

export const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label, formatter = (value) => value, labelFormatter = (label) => label }) => {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div className={`rounded-md shadow-md p-2 ${isDark ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
      <p className="text-sm font-medium mb-1">{labelFormatter(label)}</p>
      <div className="space-y-1">
        {payload.map((entry, index) => (
          <div key={`tooltip-item-${index}`} className="flex items-center">
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-xs">
              {entry.name}: {formatter(entry.value, entry.name)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ChartThemeProvider: React.FC<ChartThemeProviderProps> = ({ children }) => {
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  const colors = {
    ...chartColors,
    gradients,
  };

  return (
    <ChartThemeContext.Provider value={{ colors, isDarkMode }}>
      {children}
    </ChartThemeContext.Provider>
  );
};

export default ChartThemeProvider;
