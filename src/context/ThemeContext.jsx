import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = {
  light: {
    name: 'Classic Light',
    bg: 'bg-gray-50',
    card: 'bg-white border-gray-200 text-gray-900',
    textMuted: 'text-gray-500',
    accent: 'bg-blue-600 hover:bg-blue-700 text-white',
    sidebar: 'bg-white border-r border-gray-200'
  },
  dark: {
    name: 'Deep Charcoal',
    bg: 'bg-gray-950',
    card: 'bg-gray-900 border-gray-800 text-gray-100',
    textMuted: 'text-gray-400',
    accent: 'bg-blue-500 hover:bg-blue-600 text-white',
    sidebar: 'bg-gray-900 border-r border-gray-800'
  },
  emerald: {
    name: 'Emerald Forest',
    bg: 'bg-slate-950',
    card: 'bg-emerald-950/40 border-emerald-900/50 text-emerald-50',
    textMuted: 'text-emerald-400/80',
    accent: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    sidebar: 'bg-emerald-950 border-r border-emerald-900/50'
  },
  midnight: {
    name: 'Midnight Indigo',
    bg: 'bg-slate-950',
    card: 'bg-slate-900 border-slate-800 text-slate-100',
    textMuted: 'text-slate-400',
    accent: 'bg-indigo-600 hover:bg-indigo-500 text-white',
    sidebar: 'bg-slate-900 border-r border-slate-800'
  }
};

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('merchant-theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('merchant-theme', currentTheme);
    
    // Toggle the standard HTML 'dark' class for basic Tailwind dark: variants if needed
    if (currentTheme !== 'light') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [currentTheme]);

  return (
    <ThemeContext.Provider value={{ theme: themes[currentTheme], themeName: currentTheme, setCurrentTheme }}>
      <div className={`${themes[currentTheme].bg} min-h-screen transition-colors duration-300 text-gray-900 dark:text-gray-100`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);