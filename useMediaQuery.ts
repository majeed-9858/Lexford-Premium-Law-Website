import { useEffect, useState } from 'react';

/** Subscribes to a media query and re-renders when it changes. SSR-safe default of `false`. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const list = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(list.matches);
    list.addEventListener('change', handler);
    return () => list.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/** True when the visitor has asked the system to minimise motion. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** True on devices with a precise pointer — where cursor and magnetic effects belong. */
export function useFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}

/** True from the large-desktop breakpoint upwards. */
export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 1024px)');
}
