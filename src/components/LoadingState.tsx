/**
 * Loading State Component
 * Full page or section loading overlay
 */
import React from 'react';
import { LoadingSpinner } from './Button';

interface LoadingStateProps {
  isLoading: boolean;
  message?: string;
}

const LoadingState: React.FC<LoadingStateProps> = ({ isLoading, message = 'Loading...' }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        <p className="text-gray-600 dark:text-gray-400 font-medium">{message}</p>
      </div>
    </div>
  );
};

export { LoadingState };
export type { LoadingStateProps };
