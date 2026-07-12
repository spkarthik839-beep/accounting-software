/**
 * Navbar Component
 * Top navigation bar with search, notifications, and profile
 */
'use client';

import React, { useState } from 'react';
import { SearchBar, Button, Dropdown } from '@/components';
import { Bell, Settings, LogOut, User, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import Link from 'next/link';

interface NavbarProps {
  onMenuClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const { isDark, toggleTheme, mounted } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  if (!mounted) return null;

  return (
    <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="flex items-center justify-between h-16 px-6 gap-6">
        {/* Left Section - Logo */}
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl font-bold text-primary-600 dark:text-primary-400">
            AccounTech
          </Link>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md">
          <SearchBar
            placeholder="Search products, customers, invoices..."
            onSearch={setSearchQuery}
            suggestions={['Invoice #001', 'John Doe', 'Product XYZ']}
          />
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-smooth">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-smooth"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Profile Dropdown */}
          <Dropdown
            trigger={
              <button className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-smooth">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=john"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:inline">
                  John Doe
                </span>
              </button>
            }
            items={[
              {
                label: 'Profile',
                icon: <User className="w-4 h-4" />,
                onClick: () => console.log('Profile'),
              },
              {
                label: 'Settings',
                icon: <Settings className="w-4 h-4" />,
                onClick: () => console.log('Settings'),
              },
              {
                label: 'Logout',
                icon: <LogOut className="w-4 h-4" />,
                onClick: () => console.log('Logout'),
                danger: true,
              },
            ]}
          />
        </div>
      </div>
    </nav>
  );
};

export { Navbar };
