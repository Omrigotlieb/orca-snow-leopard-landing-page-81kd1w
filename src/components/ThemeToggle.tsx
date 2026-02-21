import { useState, useEffect } from 'react';

/** Determines initial theme from localStorage or system preference */
function getInitialTheme(): 'light' | 'dark' {
  const stored = localStorage.getItem('theme');
  if (stored === 'dark' || stored === 'light') return stored;
  if (window.matchMedia?.('(prefers-color-scheme: dark)')?.matches) return 'dark';
  return 'light';
}

/** Theme toggle button for switching between light and dark modes */
export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button type="button" aria-label="Toggle theme" onClick={handleToggle}>
      {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
    </button>
  );
}
