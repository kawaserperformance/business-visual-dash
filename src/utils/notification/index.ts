
export const notification = {
  success: (..._args: any[]) => {},
  error: (..._args: any[]) => {},
  warning: (..._args: any[]) => {},
  info: (..._args: any[]) => {},
  loading: (..._args: any[]) => {},
  notify: (..._args: any[]) => {},
  dismiss: (..._args: any[]) => {},
  update: (..._args: any[]) => {},
  promise: (..._args: any[]) => {},
  clearAll: (..._args: any[]) => {},
  exists: (..._args: any[]) => false
};

export const NotificationIds = {
  AUTO_SAVE: "auto-save-notification",
  MANUAL_SAVE: "manual-save-notification",
  SYNC_DATA: "sync-data-notification",
  OFFLINE_MODE: "offline-mode-notification",
  CONNECTION_RESTORED: "connection-restored-notification",
  DATA_LOADED: "data-loaded-notification"
};

export type NotificationOptions = any;

