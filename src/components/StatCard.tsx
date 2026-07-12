/**
 * Stat Card Component
 * Display key metrics
 */
import React from 'react';
import { Card } from './Card';
import { Badge } from './Badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency, formatNumber } from '@/utils/formatting';

interface StatCardProps {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  format?: 'currency' | 'number' | 'none';
  suffix?: string;
  onClick?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  trend,
  format = 'none',
  suffix,
  onClick,
}) => {
  let formattedValue = value;
  if (typeof value === 'number') {
    if (format === 'currency') {
      formattedValue = formatCurrency(value);
    } else if (format === 'number') {
      formattedValue = formatNumber(value);
    }
  }

  return (
    <Card
      hoverable={!!onClick}
      onClick={onClick}
      className="group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
            {formattedValue}
            {suffix && <span className="text-lg text-gray-600 dark:text-gray-400 ml-1">{suffix}</span>}
          </p>
          {trend && (
            <div className="flex items-center gap-1.5 mt-2">
              {trend.direction === 'up' ? (
                <>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                    +{trend.value}%
                  </span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                    {trend.value}%
                  </span>
                </>
              )}
              <span className="text-xs text-gray-500 dark:text-gray-500">vs last month</span>
            </div>
          )}
        </div>
        {icon && <div className="text-gray-300 dark:text-gray-600 group-hover:text-gray-400 transition-smooth">{icon}</div>}
      </div>
    </Card>
  );
};

export { StatCard };
export type { StatCardProps };
