/**
 * Payment Methods Component
 */
'use client';

import React from 'react';
import { Card, CardHeader, Button } from '@/components';
import { paymentMethods } from '@/data/pos';
import { usePOSStore } from '../posStore';
import {
  Banknote,
  Smartphone,
  CreditCard,
  Wallet,
  Check,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Banknote: <Banknote className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
  Wallet: <Wallet className="w-6 h-6" />,
};

const PaymentMethods: React.FC = () => {
  const { paymentMethod, setPaymentMethod, cartItems } = usePOSStore();

  const isDisabled = cartItems.length === 0;

  return (
    <Card padding="lg">
      <CardHeader title="Payment Method" />
      <div className="grid grid-cols-2 gap-3">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => setPaymentMethod(method.id)}
            disabled={isDisabled}
            className={`p-4 border-2 rounded-lg transition-all ${
              paymentMethod === method.id
                ? 'border-primary-600 dark:border-primary-400 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-primary-400'
            } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''} text-center`}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="text-gray-700 dark:text-gray-300">
                {iconMap[method.icon]}
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {method.label}
              </span>
              {paymentMethod === method.id && (
                <Check className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              )}
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
};

export { PaymentMethods };
