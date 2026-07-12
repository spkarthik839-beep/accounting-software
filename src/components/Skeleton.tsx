/**
 * Skeleton Loader Component
 * Placeholder while loading content
 */
import React from 'react';
import { cn } from '@/lib/cn';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  height?: string | number;
  width?: string | number;
  circle?: boolean;
}

const Skeleton: React.FC<SkeletonProps> = ({
  count = 1,
  height = '1rem',
  width = '100%',
  circle = false,
  className,
}) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-700 dark:to-gray-600',
            'animate-pulse',
            circle && 'rounded-full',
            !circle && 'rounded-lg',
            className
          )}
          style={{
            height: typeof height === 'number' ? `${height}px` : height,
            width: typeof width === 'number' ? `${width}px` : width,
          }}
        />
      ))}
    </>
  );
};

/**
 * Card Skeleton
 */
const CardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
    <Skeleton height="24px" />
    <Skeleton height="16px" width="80%" />
    <div className="space-y-2">
      <Skeleton height="16px" />
      <Skeleton height="16px" width="90%" />
    </div>
  </div>
);

/**
 * Table Row Skeleton
 */
const TableRowSkeleton: React.FC<{ columns?: number }> = ({ columns = 5 }) => (
  <tr className="border-b border-gray-200 dark:border-gray-700">
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="px-4 py-3">
        <Skeleton height="16px" />
      </td>
    ))}
  </tr>
);

export { Skeleton, CardSkeleton, TableRowSkeleton };
export type { SkeletonProps };
