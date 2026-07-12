/**
 * Invoice Preview Component
 */
'use client';

import React from 'react';
import { Card, CardHeader, Badge, Button } from '@/components';
import { usePOSStore } from '../posStore';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { Printer, Download } from 'lucide-react';

interface InvoicePreviewProps {
  invoiceNumber: string;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoiceNumber }) => {
  const { cartItems, discount, paymentMethod, customerId } = usePOSStore();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gstAmount = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity * item.gst) / 100,
    0
  );
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal + gstAmount - discountAmount;

  const handlePrint = () => {
    window.print();
  };

  if (cartItems.length === 0) {
    return (
      <Card padding="lg" className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">Add items to preview invoice</p>
      </Card>
    );
  }

  return (
    <Card padding="lg" className="print:shadow-none">
      <CardHeader
        title="Invoice Preview"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
              PDF
            </Button>
            <Button variant="primary" size="sm" icon={<Printer className="w-4 h-4" />} onClick={handlePrint}>
              Print
            </Button>
          </div>
        }
      />

      {/* Invoice Content */}
      <div className="space-y-6 print:space-y-4">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">INVOICE</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Invoice #{invoiceNumber}</p>
            </div>
            <div className="text-right text-sm text-gray-600 dark:text-gray-400">
              <p>Date: {formatDate(new Date())}</p>
              <p>Time: {new Date().toLocaleTimeString()}</p>
            </div>
          </div>
        </div>

        {/* Company & Customer Info */}
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="font-semibold text-gray-900 dark:text-white mb-2">From:</p>
            <p className="font-bold">AccounTech</p>
            <p className="text-gray-600 dark:text-gray-400">123 Business Street</p>
            <p className="text-gray-600 dark:text-gray-400">City, State 12345</p>
            <p className="text-gray-600 dark:text-gray-400">GST: 27AAXXX0000X1Z0</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-900 dark:text-white mb-2">Bill To:</p>
            <p className="font-bold">Walk-in Customer</p>
            <p className="text-gray-600 dark:text-gray-400">Payment: {paymentMethod || 'Not specified'}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left">Item</th>
                <th className="px-4 py-2 text-center">Qty</th>
                <th className="px-4 py-2 text-right">Price</th>
                <th className="px-4 py-2 text-right">GST%</th>
                <th className="px-4 py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => (
                <tr key={index} className="border-b border-gray-200 dark:border-gray-700">
                  <td className="px-4 py-2">
                    <p className="font-semibold">{item.productName}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{item.sku}</p>
                  </td>
                  <td className="px-4 py-2 text-center">{item.quantity}</td>
                  <td className="px-4 py-2 text-right">{formatCurrency(item.price)}</td>
                  <td className="px-4 py-2 text-right">{item.gst}%</td>
                  <td className="px-4 py-2 text-right font-semibold">
                    {formatCurrency(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">GST:</span>
                <span>{formatCurrency(gstAmount)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Discount ({discount}%):</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700 font-bold text-lg">
                <span>Total:</span>
                <span className="text-primary-600 dark:text-primary-400">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 text-center text-xs text-gray-600 dark:text-gray-400">
          <p>Thank you for your purchase!</p>
          <p>Please retain this invoice for your records.</p>
        </div>
      </div>
    </Card>
  );
};

export { InvoicePreview };
