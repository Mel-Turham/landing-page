'use client';
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { Monitor, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { flushSync } from 'react-dom';
const themes = [
  {
    key: 'system',
    icon: Monitor,
    label: 'System theme',
  },
  {
    key: 'light',
    icon: Sun,
    label: 'Light theme',
  },
  {
    key: 'dark',
    icon: Moon,
    label: 'Dark theme',
  },
];
export type ThemeSwitcherProps = {
  value?: 'light' | 'dark' | 'system' | undefined;
  onChange?: (theme: 'light' | 'dark' | 'system') => void;
  defaultValue?: 'light' | 'dark' | 'system';
  className?: string;
};
export const ThemeSwitcher = ({
  value,
  onChange,
  defaultValue = 'system',
  className,
}: ThemeSwitcherProps) => {
  const [theme, setTheme] = useControllableState({
    defaultProp: defaultValue,
    prop: value,
    onChange,
  });
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const handleThemeClick = useCallback(
    async (themeKey: 'light' | 'dark' | 'system') => {
      if (!ref.current) return;
      await document.startViewTransition(() => {
        flushSync(() => {
          setTheme(themeKey);
        });
      }).ready;
      const { top, left } = ref.current.getBoundingClientRect();

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${left}px ${top}px)`,
            `circle(2000px at ${left}px ${top}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    },
    [setTheme]
  );
  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return null;
  }
  return (
    <div
      ref={ref}
      className={cn(
        'relative isolate w-fit flex h-8 rounded-full bg-background p-1 ring-1 ring-border',
        className
      )}
    >
      {themes.map(({ key, icon: Icon, label }) => {
        const isActive = theme === key;
        return (
          <button
            aria-label={label}
            className='relative h-6 w-6 rounded-full cursor-pointer'
            key={key}
            onClick={() => handleThemeClick(key as 'light' | 'dark' | 'system')}
            type='button'
          >
            {isActive && (
              <motion.div
                className='absolute inset-0 rounded-full bg-secondary'
                layoutId='activeTheme'
                transition={{ type: 'spring', duration: 0.5 }}
              />
            )}
            <Icon
              className={cn(
                'relative z-10 m-auto h-4 w-4',
                isActive ? 'text-foreground' : 'text-muted-foreground'
              )}
            />
          </button>
        );
      })}
    </div>
  );
};
