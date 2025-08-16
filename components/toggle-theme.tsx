'use client';

import { useTheme } from 'next-themes';
import { ThemeSwitcher } from './ui/theme-switcher';

export function ToggleTheme() {
  const { theme, setTheme } = useTheme();
  return (
    <ThemeSwitcher
      defaultValue='system'
      onChange={setTheme}
      value={theme as 'light' | 'dark'}
    />
  );
}
