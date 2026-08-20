import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Day/Night Mode"
      title={`Switch to ${theme === 'light' ? 'Night' : 'Day'} Mode`}
      className="relative p-2.5 rounded-full border border-[#E2DDD5] dark:border-[#252525] bg-white/80 dark:bg-[#111111]/80 text-[#1A1917] dark:text-[#F2F0E8] hover:border-[#DDBE6B]/50 transition-all duration-300 shadow-xs hover:shadow-md focus:outline-none cursor-pointer group"
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        <Sun
          className={`w-5 h-5 transition-all duration-500 transform ${
            theme === 'dark'
              ? 'opacity-0 rotate-90 scale-50 absolute'
              : 'opacity-100 rotate-0 scale-100 text-[#B89535] group-hover:rotate-45'
          }`}
        />
        <Moon
          className={`w-5 h-5 transition-all duration-500 transform ${
            theme === 'light'
              ? 'opacity-0 -rotate-90 scale-50 absolute'
              : 'opacity-100 rotate-0 scale-100 text-[#DDBE6B] group-hover:-rotate-12'
          }`}
        />
      </div>
    </button>
  );
};

export default ThemeToggle;
