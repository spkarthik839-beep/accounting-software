/**
 * Notification Panel Component
 * Display system notifications
 */
import React, { useState } from 'react';
import { Card } from './Card';
import { Badge } from './Badge';
import { X, Bell } from 'lucide-react';
import { formatTime } from '@/utils/formatting';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

interface NotificationPanelProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  onMarkAsRead?: (id: string) => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({
  notifications,
  onDismiss,
  onMarkAsRead,
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  const typeStyles = {
    info: 'info',
    success: 'success',
    warning: 'warning',
    error: 'danger',
  };

  return (
    <div className="space-y-2">
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 px-4">
          <Bell className="w-8 h-8 text-gray-300 mb-2" />
          <p className="text-sm text-gray-600 dark:text-gray-400">No notifications</p>
        </div>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification.id}
            onClick={() => onMarkAsRead?.(notification.id)}
            className="group relative"
          >
            <Card
              className={`cursor-pointer ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
              padding="md"
            >
              <div className="flex gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      {notification.title}
                    </h4>
                    <Badge variant={typeStyles[notification.type] as any} size="sm">
                      {notification.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {formatTime(notification.timestamp)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDismiss(notification.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
            </Card>
          </div>
        ))
      )}
    </div>
  );
};

export { NotificationPanel };
export type { Notification, NotificationPanelProps };
