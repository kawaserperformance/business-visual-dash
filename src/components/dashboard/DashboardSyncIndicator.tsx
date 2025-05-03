
import React from "react";
import { SyncStatusIndicator } from "./SyncStatusIndicator";

export function DashboardSyncIndicator() {
  return (
    <div className="hidden md:flex items-center">
      <SyncStatusIndicator />
    </div>
  );
}
