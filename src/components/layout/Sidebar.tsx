/**
 * Sidebar Component
 * Main navigation sidebar
 */
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Truck,
  FileText,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

interface SidebarLink {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  sublinks?: SidebarLink[];
}

const sidebarLinks: SidebarLink[] = [
  { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'POS Billing', href: '/pos', icon: <ShoppingCart className="w-5 h-5" /> },
  { label: 'Products', href: '/products', icon: <Package className="w-5 h-5" /> },
  { label: 'Inventory', href: '/inventory', icon: <Truck className="w-5 h-5" /> },
  { label: 'Customers', href: '/customers', icon: <Users className="w-5 h-5" /> },
  { label: 'Suppliers', href: '/suppliers', icon: <Truck className="w-5 h-5" /> },
  { label: 'Purchase', href: '/purchase', icon: <FileText className="w-5 h-5" /> },
  { label: 'Accounting', href: '/accounting', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Reports', href: '/reports', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Settings', href: '/settings', icon: <Settings className="w-5 h-5" /> },
  { label: 'Support', href: '/support', icon: <HelpCircle className="w-5 h-5" /> },
];

interface SidebarProps {
  collapsible?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsible = true }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (label: string) => {
    const newSet = new Set(expandedItems);
    if (newSet.has(label)) {
      newSet.delete(label);
    } else {
      newSet.add(label);
    }
    setExpandedItems(newSet);
  };

  const sidebarContent = (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!isCollapsed && <h1 className="text-lg font-bold text-white">AccounTech</h1>}
        {collapsible && (
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-gray-700 rounded transition-smooth hidden lg:block"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {sidebarLinks.map((link) => (
          <div key={link.label}>
            <Link
              href={link.href}
              className={cn(
                'flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-smooth',
                'text-gray-300 hover:bg-gray-700 hover:text-white',
                'group'
              )}
              onClick={() => link.sublinks && toggleExpanded(link.label)}
            >
              <div className="flex items-center gap-3 flex-1">
                {link.icon}
                {!isCollapsed && <span>{link.label}</span>}
                {!isCollapsed && link.badge && (
                  <span className="ml-auto text-xs bg-red-500 text-white px-2 py-1 rounded-full">
                    {link.badge}
                  </span>
                )}
              </div>
            </Link>
          </div>
        ))}
      </nav>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed bottom-6 right-6 lg:hidden z-40 bg-primary-600 text-white p-3 rounded-full shadow-lg"
      >
        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'bg-sidebar text-white h-screen fixed left-0 top-0 pt-16 transition-all duration-300 overflow-y-auto border-r border-gray-700',
          isCollapsed ? 'w-20' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 lg:hidden z-30" onClick={() => setIsMobileOpen(false)} />
          <aside className="fixed left-0 top-16 h-screen w-64 bg-sidebar text-white z-40 overflow-y-auto">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
};

export { Sidebar };
export type { SidebarProps, SidebarLink };
