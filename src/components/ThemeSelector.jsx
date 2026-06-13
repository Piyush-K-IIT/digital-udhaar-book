import React, { useState } from 'react';
import { useTheme, themes } from '../context/ThemeContext';
import { Palette, Check } from 'lucide-react';

export default function ThemeSelector() {
  const { themeName, setCurrentTheme, theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold shadow-sm transition-all cursor-pointer ${theme.card}`}
      >
        <Palette size={14} />
        <span>Theme: {themes[themeName].name}</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop layer to close dropdown when clicking away */}
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          
          <div className={`absolute right-0 mt-2 w-48 rounded-xl border p-1.5 shadow-xl z-20 transition-all ${theme.card}`}>
            <p className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 text-gray-400">
              Select Branding Style
            </p>
            {Object.keys(themes).map((key) => (
              <button
                key={key}
                onClick={() => {
                  setCurrentTheme(key);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer text-left hover:bg-gray-100 dark:hover:bg-gray-800`}
              >
                <span>{themes[key].name}</span>
                {themeName === key && <Check size={12} className="text-blue-500" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}