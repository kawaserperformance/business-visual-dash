
import React, { memo } from "react";

export const BusinessLoadingState = memo(function BusinessLoadingState() {
  return (
    <div className="space-y-6 p-6">
      <div className="h-8 w-64 bg-muted animate-pulse rounded-md"></div>
      <div className="space-y-4">
        <div className="h-20 bg-muted animate-pulse rounded-md"></div>
        <div className="h-[400px] bg-muted animate-pulse rounded-md"></div>
      </div>
    </div>
  );
});
