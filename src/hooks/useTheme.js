import { useSyncExternalStore } from 'react';

/* Reads the active theme from <html data-theme="dark"> — the same attribute
   the design tokens and <ThemeToggle /> use — so anything that cannot be
   styled with CSS variables (e.g. third-party widgets such as the Google
   sign-in button) can follow light / dark mode. Re-renders on every switch. */
const getTheme = () =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

/** @returns {'light' | 'dark'} */
export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme, () => 'light');
}
