/**
 * Toast/Alert Component
 * Using Sonner for notifications
 */
import { toast } from 'sonner';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastOptions {
  duration?: number;
  description?: string;
}

const showToast = (message: string, type: ToastType = 'info', options?: ToastOptions) => {
  const { duration = 4000, description } = options || {};

  const toastConfig = {
    duration,
    description,
  };

  switch (type) {
    case 'success':
      return toast.success(message, {
        ...toastConfig,
        icon: <CheckCircle className="w-5 h-5" />,
      });
    case 'error':
      return toast.error(message, {
        ...toastConfig,
        icon: <AlertCircle className="w-5 h-5" />,
      });
    case 'warning':
      return toast.warning(message, {
        ...toastConfig,
        icon: <AlertTriangle className="w-5 h-5" />,
      });
    case 'info':
    default:
      return toast.info(message, {
        ...toastConfig,
        icon: <Info className="w-5 h-5" />,
      });
  }
};

export { showToast };
export type { ToastType, ToastOptions };
