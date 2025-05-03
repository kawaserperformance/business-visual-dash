
import { useState, useEffect } from "react";

// Custom hook for working with localStorage
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options?: {
    parseJSON?: boolean;
    onError?: (error: unknown) => void;
    serialize?: (value: T) => string;
    deserialize?: (value: string) => T;
  }
): [T, (value: T | ((val: T) => T)) => void] {
  const {
    parseJSON = true,
    onError = console.error,
    serialize = JSON.stringify,
    deserialize = JSON.parse,
  } = options || {};

  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      
      // Parse stored json or if none return initialValue
      if (item) {
        return parseJSON ? deserialize(item) : item as unknown as T;
      }
      
      // If no value exists, initialize with initialValue
      window.localStorage.setItem(key, parseJSON ? serialize(initialValue) : initialValue as unknown as string);
      return initialValue;
    } catch (error) {
      // If error also return initialValue
      onError(error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage.
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to local storage
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          key,
          parseJSON ? serialize(valueToStore) : valueToStore as unknown as string
        );
      }
    } catch (error) {
      onError(error);
    }
  };

  // Update stored value if the key changes
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(parseJSON ? deserialize(item) : item as unknown as T);
      } else {
        setStoredValue(initialValue);
        window.localStorage.setItem(key, parseJSON ? serialize(initialValue) : initialValue as unknown as string);
      }
    } catch (error) {
      onError(error);
    }
  }, [key]);

  return [storedValue, setValue];
}
