/**
 * Confirmation Dialog Component
 * Ask for user confirmation before action
 */
import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertCircle } from 'lucide-react';

interface ConfirmationDialogProps {
  isOpen: boolean;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  isDangerous?: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  isLoading = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} closeButton={false} size="sm">
      <div className="flex gap-4">
        {isDangerous && <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />}
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
          {description && <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{description}</p>}
        </div>
      </div>

      <div className="flex gap-3 mt-6 justify-end">
        <Button variant="ghost" onClick={onCancel} disabled={isLoading}>
          {cancelText}
        </Button>
        <Button
          variant={isDangerous ? 'danger' : 'primary'}
          onClick={onConfirm}
          isLoading={isLoading}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};

export { ConfirmationDialog };
export type { ConfirmationDialogProps };
