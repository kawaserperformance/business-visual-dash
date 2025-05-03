
// Interface for notification options
export interface NotificationOptions {
  duration?: number;
  id?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  onDismiss?: () => void;
  onAutoClose?: () => void;
  preventDuplicates?: boolean;
  updateExisting?: boolean;
  incrementCounter?: boolean;
}

// Active notifications tracking
export interface ActiveNotification {
  id: string;
  type: string;
  count: number;
  timestamp: number;
}

// Notification IDs for common operations
export const NotificationIds = {
  AUTO_SAVE: "auto-save-notification",
  MANUAL_SAVE: "manual-save-notification",
  SYNC_DATA: "sync-data-notification",
  OFFLINE_MODE: "offline-mode-notification",
  CONNECTION_RESTORED: "connection-restored-notification",
  DATA_LOADED: "data-loaded-notification"
};
