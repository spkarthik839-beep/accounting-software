/**
 * Empty State Component
 * Display when no data is available
 */
import React from 'react';
import { Package } from 'lucide-react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = <Package className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      {description && <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-6">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
};

export { EmptyState };
export type { EmptyStateProps };
