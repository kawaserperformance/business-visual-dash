
import { useState, useEffect } from 'react';

/**
 * Custom hook for responsive design that handles media queries
 * @param query Media query string to match against
 * @returns Boolean indicating if the media query matches
 */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // Create media query list
    const mediaQuery = window.matchMedia(query);
    
    // Set the initial value
    setMatches(mediaQuery.matches);

    // Define and pass the handler to listen for changes
    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Add the event listener
    mediaQuery.addEventListener('change', handler);
    
    // Clean up
    return () => {
      mediaQuery.removeEventListener('change', handler);
    };
  }, [query]);

  return matches;
};

/**
 * Predefined media query hooks for common breakpoints
 */
export const useIsMobile = () => useMediaQuery('(max-width: 639px)');
export const useIsTablet = () => useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)');
export const useIsLargeDesktop = () => useMediaQuery('(min-width: 1280px)');

/**
 * Get appropriate element size based on screen size
 * @param sizes Object containing sizes for different breakpoints
 * @returns The appropriate size for the current screen
 */
export const useResponsiveSize = (sizes: {
  mobile?: string | number;
  tablet?: string | number;
  desktop?: string | number;
  largeDesktop?: string | number;
  default: string | number;
}): string | number => {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();
  const isLargeDesktop = useIsLargeDesktop();

  if (isMobile && sizes.mobile !== undefined) return sizes.mobile;
  if (isTablet && sizes.tablet !== undefined) return sizes.tablet;
  if (isDesktop && sizes.desktop !== undefined) return sizes.desktop;
  if (isLargeDesktop && sizes.largeDesktop !== undefined) return sizes.largeDesktop;
  
  return sizes.default;
};
