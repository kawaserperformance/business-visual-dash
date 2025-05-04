
import { useEffect, useState } from "react";

/**
 * Gets the appropriate radius percentages based on the chart type and screen size
 */
export const getRadiusPercentage = (type: "pie" | "donut", isSmallScreen: boolean) => {
  return {
    innerRadius: type === "donut" ? (isSmallScreen ? "45%" : "50%") : 0,
    outerRadius: isSmallScreen ? "80%" : "75%"
  };
};

/**
 * Custom hook to detect small screens
 */
export const useScreenSize = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  
  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 640);
    };
    
    // Initial check
    checkScreenSize();
    
    // Add event listener
    window.addEventListener('resize', checkScreenSize);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  return isSmallScreen;
};

/**
 * Validate and filter chart data 
 * @param data The chart data to validate
 * @param dataKey The key to use for the value (default: "value")
 */
export const getValidChartData = (
  data: Array<{[key: string]: any}> | undefined, 
  dataKey: string = "value"
) => {
  return Array.isArray(data) && data.length > 0 ? 
    data.filter(item => 
      item && 
      typeof item[dataKey] === 'number' && 
      !isNaN(item[dataKey]) && 
      item[dataKey] > 0
    ) : 
    [];
};
