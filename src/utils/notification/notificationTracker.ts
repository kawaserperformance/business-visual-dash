import { ActiveNotification } from "./types";

// Keep track of active notifications
const activeNotifications = new Map<string, ActiveNotification>();

export const notificationTracker = {
  /**
   * Add a notification to the tracking system
   */
  add: (id: string, type: string): void => {
    activeNotifications.set(id, {
      id,
      type,
      count: 1,
      timestamp: Date.now()
    });
  },
  
  /**
   * Update an existing notification
   */
  update: (id: string): void => {
    const existing = activeNotifications.get(id);
    if (existing) {
      existing.timestamp = Date.now();
      existing.count += 1;
    }
  },
  
  /**
   * Remove a notification from the tracking system
   */
  remove: (id: string): void => {
    activeNotifications.delete(id);
  },
  
  /**
   * Check if a notification with the given ID exists
   */
  exists: (id: string): boolean => {
    return activeNotifications.has(id);
  },
  
  /**
   * Get a notification by ID
   */
  get: (id: string): ActiveNotification | undefined => {
    return activeNotifications.get(id);
  },
  
  /**
   * Clear all notifications
   */
  clearAll: (): void => {
    activeNotifications.clear();
  },
  
  /**
   * Get the current count for a notification
   */
  getCount: (id: string): number => {
    return activeNotifications.get(id)?.count || 0;
  }
};
