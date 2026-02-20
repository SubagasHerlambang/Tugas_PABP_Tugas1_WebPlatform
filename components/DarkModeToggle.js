'use client';

import { useEffect, useState } from 'react';

/**
 * Komponen Dark Mode Toggle
 * Manage dark mode theme untuk seluruh aplikasi
 */
export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load dark mode preference saat mount
  useEffect(() => {
    // Check localStorage atau system preference
    const saved = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const shouldBeDark = saved ? JSON.parse(saved) : prefersDark;
    setIsDark(shouldBeDark);
    setIsLoaded(true);
  }, []);

  // Apply dark mode
  useEffect(() => {
    if (!isLoaded) return;

    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    localStorage.setItem('darkMode', JSON.stringify(isDark));
  }, [isDark, isLoaded]);

  if (!isLoaded) return null;

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
