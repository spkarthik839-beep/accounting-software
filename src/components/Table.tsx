/**
 * Table Component
 * Reusable table with sorting and pagination
 */
import React from 'react';
import { cn } from '@/lib/cn';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
  width?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onSort?: (key: string, direction: 'asc' | 'desc') => void;
  sortKey?: string;
  sortDirection?: 'asc' | 'desc';
  hover?: boolean;
  striped?: boolean;
  selectable?: boolean;
  onSelectAll?: (selected: boolean) => void;
  onSelectRow?: (item: T, selected: boolean) => void;
  selectedRows?: Set<any>;
}

const Table = React.forwardRef<HTMLTableElement, TableProps<any>>((
  {
    columns,
    data,
    onSort,
    sortKey,
    sortDirection,
    hover = true,
    striped = true,
    selectable = false,
    onSelectAll,
    onSelectRow,
    selectedRows = new Set(),
  },
  ref
) => {
  const handleSort = (key: string) => {
    const newDirection =
      sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
    onSort?.(key, newDirection);
  };

  const isAllSelected = data.length > 0 && selectedRows.size === data.length;
  const isSomeSelected = selectedRows.size > 0 && selectedRows.size < data.length;

  return (
    <div className="overflow-x-auto">
      <table
        ref={ref}
        className="w-full text-sm text-left text-gray-700 dark:text-gray-300"
      >
        <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <tr>
            {selectable && (
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  indeterminate={isSomeSelected}
                  onChange={(e) => onSelectAll?.(e.target.checked)}
                  className="rounded border-gray-300"
                />
              </th>
            )}
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={cn(
                  'px-4 py-3 font-semibold text-gray-900 dark:text-gray-100',
                  column.sortable && 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
                style={{ width: column.width }}
                onClick={() => column.sortable && handleSort(String(column.key))}
              >
                <div className="flex items-center gap-2">
                  <span>{column.label}</span>
                  {column.sortable && (
                    <span className="text-gray-400">
                      {sortKey === String(column.key) ? (
                        sortDirection === 'asc' ? (
                          <ArrowUp className="w-4 h-4" />
                        ) : (
                          <ArrowDown className="w-4 h-4" />
                        )
                      ) : (
                        <ArrowUpDown className="w-4 h-4" />
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className={cn(
                'border-b border-gray-200 dark:border-gray-700 transition-smooth',
                striped && index % 2 === 0 && 'bg-gray-50 dark:bg-gray-900/30',
                hover && 'hover:bg-gray-100 dark:hover:bg-gray-700'
              )}
            >
              {selectable && (
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(item)}
                    onChange={(e) => onSelectRow?.(item, e.target.checked)}
                    className="rounded border-gray-300"
                  />
                </td>
              )}
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className="px-4 py-3"
                  style={{ width: column.width }}
                >
                  {column.render
                    ? column.render(item[column.key], item)
                    : item[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

Table.displayName = 'Table';

export { Table };
export type { TableProps, Column };
