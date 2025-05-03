
import React from "react";
import { Legend, Tooltip } from "recharts";
import { CustomTooltip } from "./ChartThemeProvider";

interface ChartLegendTooltipProps {
  isSmallScreen: boolean;
  formatter: (value: number, name?: string) => string;
}

const ChartLegendTooltip: React.FC<ChartLegendTooltipProps> = ({
  isSmallScreen,
  formatter
}) => {
  return (
    <>
      <Tooltip
        content={<CustomTooltip formatter={formatter} />}
        wrapperStyle={{ direction: 'rtl' }} // RTL support for tooltip
      />
      <Legend
        verticalAlign="top"
        height={isSmallScreen ? 24 : 36}
        iconType="circle"
        iconSize={isSmallScreen ? 6 : 8}
        wrapperStyle={{ 
          paddingBottom: isSmallScreen ? "5px" : "10px",
          fontSize: isSmallScreen ? 8 : 11,
          direction: 'rtl' // RTL support for legend
        }}
      />
    </>
  );
};

export default ChartLegendTooltip;
