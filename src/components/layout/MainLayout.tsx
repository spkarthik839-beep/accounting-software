/**
 * Main App Layout
 * Combines Sidebar and Navbar
 */
'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { cn } from '@/lib/cn';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <Sidebar collapsible />
      <main className="pt-16 lg:pl-64 transition-all duration-300">
        <div className="container-custom py-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export { MainLayout };
export type { MainLayoutProps };
