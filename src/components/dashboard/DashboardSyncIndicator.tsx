
import React from "react";
import { SyncStatusIndicator } from "./SyncStatusIndicator";

export function DashboardSyncIndicator() {
  return (
    <div className="flex items-center">
      <SyncStatusIndicator />
    </div>
  );
}
