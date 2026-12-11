'use client';
import { useSyncExternalStore } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

// The initial class is set by the inline script in app/layout.tsx; this reads
// it from the DOM (null during SSR) and keeps localStorage in sync on toggle.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const getSnapshot = () => document.documentElement.classList.contains('dark');
const getServerSnapshot = () => null;

export default function DarkModeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('darkMode', String(next));
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
    >
      {isDark === null ? null : isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
    </button>
  );
}
