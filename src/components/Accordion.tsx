/**
 * Accordion Component
 * Collapsible content sections
 */
import React, { useState } from 'react';
import { cn } from '@/lib/cn';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string;
  allowMultiple?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpen,
  allowMultiple = false,
}) => {
  const [openIds, setOpenIds] = useState<Set<string>>(
    defaultOpen ? new Set([defaultOpen]) : new Set()
  );

  const toggleItem = (id: string) => {
    const newOpen = new Set(openIds);
    if (newOpen.has(id)) {
      newOpen.delete(id);
    } else {
      if (!allowMultiple) {
        newOpen.clear();
      }
      newOpen.add(id);
    }
    setOpenIds(newOpen);
  };

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
        >
          <button
            onClick={() => toggleItem(item.id)}
            className="w-full px-4 py-3 flex items-center justify-between bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-smooth"
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="font-medium text-gray-900 dark:text-white text-left">
                {item.title}
              </span>
            </div>
            <ChevronDown
              className={cn(
                'w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform duration-200',
                openIds.has(item.id) && 'rotate-180'
              )}
            />
          </button>
          {openIds.has(item.id) && (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export { Accordion };
export type { AccordionProps, AccordionItem };
