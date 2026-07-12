/**
 * Tabs Component
 * Tabbed interface for organizing content
 */
import React, { useState } from 'react';
import { cn } from '@/lib/cn';

interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  variant?: 'default' | 'pills';
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab = tabs[0]?.id,
  onChange,
  variant = 'default',
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className="w-full">
      <div
        className={cn(
          'flex gap-2 border-b border-gray-200 dark:border-gray-700',
          variant === 'pills' && 'flex-wrap gap-3 border-0 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg'
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            disabled={tab.disabled}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 font-medium text-sm transition-smooth',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              activeTab === tab.id
                ? variant === 'pills'
                  ? 'bg-white dark:bg-gray-900 text-primary-600 dark:text-primary-400 rounded-md'
                  : 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400 -mb-0.5'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4">{activeContent}</div>
    </div>
  );
};

export { Tabs };
export type { TabsProps, TabItem };
