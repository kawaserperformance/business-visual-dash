
// وظائف مساعدة لمزامنة البيانات

/**
 * تخزين حالة التغييرات المعلقة في التخزين المحلي
 */
export function storePendingChangesState(hasPending: boolean): void {
  localStorage.setItem('has_pending_changes', hasPending ? 'true' : 'false');
}

/**
 * تخزين وقت آخر مزامنة في التخزين المحلي
 */
export function storeLastSyncTime(date: Date): void {
  localStorage.setItem('last_synced_at', date.toISOString());
}

/**
 * الحصول على حالة التغييرات المعلقة من التخزين المحلي
 */
export function getPendingChangesState(): boolean {
  return localStorage.getItem('has_pending_changes') === 'true';
}

/**
 * الحصول على وقت آخر مزامنة من التخزين المحلي
 */
export function getLastSyncTime(): Date | null {
  const lastSyncedStr = localStorage.getItem('last_synced_at');
  return lastSyncedStr ? new Date(lastSyncedStr) : null;
}

/**
 * تنسيق مفتاح التخزين المحلي
 */
export function getLocalStorageKey(key: string): string {
  return `data_${key}`;
}
