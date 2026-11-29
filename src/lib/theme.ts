// theme.ts, dark/light theme state

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'ab-theme';

export function readTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  return window.localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // private mode etc., the attribute still flips for this session
  }
}

export function toggleTheme(): Theme {
  const next: Theme = readTheme() === 'light' ? 'dark' : 'light';
  applyTheme(next);
  return next;
}
