import { useState, useEffect } from 'react';

/**
 * Custom hook for managing localStorage with React state
 * @param {string} key - The localStorage key
 * @param {*} initialValue - The initial value if no value exists in localStorage
 * @returns {[value, setValue, removeValue]} - Current value, setter function, and remove function
 */
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to localStorage
      if (valueToStore === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Function to remove the item from localStorage
  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  };

  // Listen for changes to localStorage from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing localStorage value for key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue, removeValue];
}

/**
 * Hook for managing user preferences in localStorage
 */
export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage('userPreferences', {
    theme: 'light',
    currency: 'USD',
    measurementUnit: 'miles',
    sortPreference: 'make',
    viewMode: 'grid', // 'grid' or 'list'
  });

  const updatePreference = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return {
    preferences,
    updatePreference,
    setPreferences
  };
}

/**
 * Hook for managing recently viewed cars
 */
export function useRecentlyViewed(maxItems = 10) {
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recentlyViewedCars', []);

  const addToRecentlyViewed = (car) => {
    setRecentlyViewed(prev => {
      // Remove the car if it already exists
      const filtered = prev.filter(item => item.id !== car.id);
      
      // Add the car to the beginning of the array
      const updated = [car, ...filtered];
      
      // Keep only the most recent items
      return updated.slice(0, maxItems);
    });
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewed([]);
  };

  return {
    recentlyViewed,
    addToRecentlyViewed,
    clearRecentlyViewed
  };
}

/**
 * Hook for managing saved searches
 */
export function useSavedSearches() {
  const [savedSearches, setSavedSearches] = useLocalStorage('savedSearches', []);

  const saveSearch = (searchData) => {
    const search = {
      id: Date.now(),
      ...searchData,
      savedAt: new Date().toISOString()
    };

    setSavedSearches(prev => [search, ...prev.slice(0, 9)]); // Keep only 10 searches
  };

  const removeSearch = (id) => {
    setSavedSearches(prev => prev.filter(search => search.id !== id));
  };

  const clearSavedSearches = () => {
    setSavedSearches([]);
  };

  return {
    savedSearches,
    saveSearch,
    removeSearch,
    clearSavedSearches
  };
}
