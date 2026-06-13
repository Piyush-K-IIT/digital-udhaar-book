import React from 'react';
import { useTheme } from '../context/ThemeContext'; // Make sure this path correctly points to your ThemeContext file
import ThemeSelector from './ThemeSelector';         // Make sure this path points to your ThemeSelector file

export default function MainLayout({ children, sidebar, statsHeader }) {
  const { theme } = useTheme();

  return (
    <div className={`flex flex-col h-screen w-screen overflow-hidden ${theme.bg}`}>
      
      {/* 1. Top Banner Stats Block Injection */}
      {statsHeader}

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* 2. Left Hand Navigation Sidebar Column */}
        <aside className={`w-full md:w-80 flex flex-col ${theme.sidebar}`}>
          <div className="p-4 border-b flex items-center justify-between border-gray-200 dark:border-gray-800">
            <h1 className="font-black tracking-tight text-lg text-gray-900 dark:text-gray-100">Udhaar Book</h1>
            {/* Injected Theme Dropdown Component */}
            <ThemeSelector />
          </div>
          <div className="flex-1 overflow-y-auto">
            {/* ⚡ Dynamic Customer List gets rendered directly here now! */}
            {sidebar}
          </div>
        </aside>

        {/* 3. Main Dynamic Ledger Right Workspace Content Panel */}
        <main className="flex-1 flex flex-col h-full overflow-hidden">
          {children}
        </main>
      </div>

    </div>
  );
}