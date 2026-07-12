/**
 * Shopping Cart Component for POS
 */
'use client';

import React from 'react';
import { Card, CardHeader, Table, Button, Input } from '@/components';
import { usePOSStore } from '../posStore';
import { formatCurrency } from '@/utils/formatting';
import { Trash2, Plus, Minus } from 'lucide-react';

const ShoppingCart: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, discount, setDiscount } = usePOSStore();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gstAmount = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity * item.gst) / 100,
    0
  );
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal + gstAmount - discountAmount;

  const columns = [
    { key: 'productName' as const, label: 'Product', sortable: true, width: '30%' },
    {
      key: 'price' as const,
      label: 'Price',
      render: (value: number) => formatCurrency(value),
      width: '20%',
    },
    {
      key: 'quantity' as const,
      label: 'Qty',
      render: (value: number, item: any) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateQuantity(item.productId, value - 1)}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="number"
            value={value}
            onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value) || 1)}
            className="w-10 text-center border rounded px-2 py-1 text-sm"
          />
          <button
            onClick={() => updateQuantity(item.productId, value + 1)}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      ),
      width: '25%',
    },
    {
      key: 'productId' as const,
      label: 'Total',
      render: (value: string, item: any) =>
        formatCurrency(item.price * item.quantity),
      width: '15%',
    },
    {
      key: 'productId' as const,
      label: 'Action',
      render: (value: string) => (
        <button
          onClick={() => removeFromCart(value)}
          className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ),
      width: '10%',
    },
  ];

  return (
    <div className="space-y-4">
      <Card padding="lg">
        <CardHeader title="Shopping Cart" description={`${cartItems.length} items`} />
        {cartItems.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Cart is empty</p>
          </div>
        ) : (
          <Table columns={columns} data={cartItems} />
        )}
      </Card>

      {/* Cart Summary */}
      <Card padding="lg">
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
            <span className="font-semibold">{formatCurrency(subtotal)}</span>
          </div>

          <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-400">GST</span>
            <span className="font-semibold">{formatCurrency(gstAmount)}</span>
          </div>

          <div className="space-y-2 pb-3 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Discount (%)</span>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                  min="0"
                  max="100"
                  className="w-20"
                />
                <span className="text-sm font-semibold">-{formatCurrency(discountAmount)}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
            <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export { ShoppingCart };
