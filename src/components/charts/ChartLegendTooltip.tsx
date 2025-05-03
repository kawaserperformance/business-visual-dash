
import React from "react";
import { Legend, Tooltip } from "recharts";
import { CustomTooltip } from "./ChartThemeProvider";
import { useMediaQuery } from "@/hooks/use-media-query";

interface ChartLegendTooltipProps {
  isSmallScreen: boolean;
  formatter: (value: number, name?: string) => string;
}

const ChartLegendTooltip: React.FC<ChartLegendTooltipProps> = ({
  isSmallScreen,
  formatter
}) => {
  // Further refine sizing based on exact screen dimensions
  const isMobile = useMediaQuery('(max-width: 639px)');
  
  // Calculate optimal sizes based on screen size
  const iconSize = isMobile ? 5 : isSmallScreen ? 7 : 8;
  const legendHeight = isMobile ? 20 : isSmallScreen ? 26 : 36;
  const fontSize = isMobile ? 7 : isSmallScreen ? 9 : 11;
  const paddingBottom = isMobile ? "4px" : isSmallScreen ? "6px" : "10px";
  
  return (
    <>
      <Tooltip
        content={<CustomTooltip formatter={formatter} />}
        wrapperStyle={{ 
          direction: 'rtl',
          zIndex: 1000, // Ensure tooltip is always on top
          maxWidth: isMobile ? '90vw' : '30rem'
        }}
      />
      <Legend
        verticalAlign="top"
        height={legendHeight}
        iconType="circle"
        iconSize={iconSize}
        wrapperStyle={{ 
          paddingBottom: paddingBottom,
          fontSize: fontSize,
          direction: 'rtl', // RTL support for legend
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}
      />
    </>
  );
};

export default ChartLegendTooltip;
