import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  overHero?: boolean;
}

export function ThemeToggle({ overHero = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Editorial mode' : 'Switch to Dark Cinematic mode'}
      title={isDark ? 'Editorial Ivory (Light)' : 'Cinematic Black (Dark)'}
      className={`relative flex items-center justify-center w-9 h-9 border transition-colors duration-200 cursor-pointer shrink-0 ${
        overHero
          ? 'border-white/25 text-[#F4F1EB] hover:border-white/60 hover:bg-white/10'
          : 'border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, rotate: -45, scale: 0.75 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            <Sun className="w-4 h-4" strokeWidth={1.6} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, rotate: 45, scale: 0.75 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            <Moon className="w-4 h-4" strokeWidth={1.6} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
