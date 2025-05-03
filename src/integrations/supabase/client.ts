
import { createClient } from '@supabase/supabase-js';

// Get the Supabase URL and anon key from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Validate that the required environment variables are set
if (!supabaseUrl) {
  console.error('Missing VITE_SUPABASE_URL environment variable. Please set it in your .env file.');
}

if (!supabaseAnonKey) {
  console.error('Missing VITE_SUPABASE_ANON_KEY environment variable. Please set it in your .env file.');
}

// Create a single supabase client for the entire app with enhanced configuration
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    storage: localStorage,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
  global: {
    headers: {
      'x-application-name': 'business-dashboard',
    },
  },
});

// Helper to determine if we're in an offline state
export const isOffline = (): boolean => {
  return !navigator.onLine;
};

// Enhanced offline detection that considers both browser status and connection quality
export const getConnectionStatus = (): {
  isOnline: boolean;
  connectionQuality: 'good' | 'poor' | 'offline';
} => {
  const online = navigator.onLine;
  
  // Check for stored information about failed requests
  const recentFailedRequests = parseInt(localStorage.getItem('recent_failed_requests') || '0', 10);
  
  // Determine connection quality
  let connectionQuality: 'good' | 'poor' | 'offline' = 'good';
  if (!online) {
    connectionQuality = 'offline';
  } else if (recentFailedRequests > 3) {
    connectionQuality = 'poor';
  }
  
  return {
    isOnline: online,
    connectionQuality
  };
};

// Function to track failed network requests for better offline detection
export const trackFailedRequest = (): void => {
  const recentFailedRequests = parseInt(localStorage.getItem('recent_failed_requests') || '0', 10);
  localStorage.setItem('recent_failed_requests', (recentFailedRequests + 1).toString());
  
  // Reset the counter after 5 minutes
  setTimeout(() => {
    localStorage.setItem('recent_failed_requests', '0');
  }, 5 * 60 * 1000);
};

// Function to reset failed request counter (call this after successful requests)
export const resetFailedRequests = (): void => {
  localStorage.setItem('recent_failed_requests', '0');
};

// Setup custom online/offline event listeners with debounce
export const setupConnectionMonitoring = (
  onConnectionChange?: (status: { isOnline: boolean; connectionQuality: string }) => void
) => {
  let timeout: ReturnType<typeof setTimeout>;
  
  const handleConnectionChange = () => {
    // Clear any existing timeout
    clearTimeout(timeout);
    
    // Debounce connection change events (wait 1 second to make sure it's stable)
    timeout = setTimeout(() => {
      const status = getConnectionStatus();
      
      // If callback provided, notify about the change
      if (onConnectionChange) {
        onConnectionChange(status);
      }
      
      // Dispatch a custom event for other components to listen to
      const event = new CustomEvent('connectionStatusChanged', { 
        detail: status
      });
      window.dispatchEvent(event);
    }, 1000);
  };
  
  // Set up native event listeners
  window.addEventListener('online', handleConnectionChange);
  window.addEventListener('offline', handleConnectionChange);
  
  // Initial check
  handleConnectionChange();
  
  // Return a cleanup function
  return () => {
    window.removeEventListener('online', handleConnectionChange);
    window.removeEventListener('offline', handleConnectionChange);
    clearTimeout(timeout);
  };
};
