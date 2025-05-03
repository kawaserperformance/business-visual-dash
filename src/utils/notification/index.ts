
export const notification = {
  success: () => {},
  error: () => {},
  warning: () => {},
  info: () => {},
  loading: () => {},
  notify: () => {},
  dismiss: () => {},
  update: () => {},
  promise: () => {},
  clearAll: () => {},
  exists: () => false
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
