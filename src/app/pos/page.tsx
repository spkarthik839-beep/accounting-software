/**
 * Complete POS Page
 */
'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button, Modal, ConfirmationDialog } from '@/components';
import { ProductSearch } from './ProductSearch';
import { ShoppingCart } from './ShoppingCart';
import { PaymentMethods } from './PaymentMethods';
import { InvoicePreview } from './InvoicePreview';
import { usePOSStore } from './posStore';
import { showToast } from '@/components/Toast';
import { Plus, RotateCcw, Check } from 'lucide-react';

const POSPage: React.FC = () => {
  const [invoiceNumber, setInvoiceNumber] = useState('INV-001');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const { cartItems, clearCart, paymentMethod } = usePOSStore();

  const handleCompleteTransaction = () => {
    if (cartItems.length === 0) {
      showToast('Cart is empty', 'warning');
      return;
    }
    if (!paymentMethod) {
      showToast('Please select a payment method', 'warning');
      return;
    }
    setShowConfirmDialog(true);
  };

  const handleConfirmTransaction = async () => {
    setShowConfirmDialog(false);
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setShowSuccessModal(true);
  };

  const handleNewTransaction = () => {
    setShowSuccessModal(false);
    const nextInvoiceNum = `INV-${String(parseInt(invoiceNumber.split('-')[1]) + 1).padStart(3, '0')}`;
    setInvoiceNumber(nextInvoiceNum);
    clearCart();
    showToast('Ready for new transaction', 'success');
  };

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">POS Billing</h1>
        <p className="text-gray-600 dark:text-gray-400">Create and manage sales invoices</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Product Search & Cart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Product Search */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Search Products</h2>
            <ProductSearch />
          </div>
        </div>

        {/* Right Column - Cart & Checkout */}
        <div className="space-y-6">
          {/* Shopping Cart */}
          <ShoppingCart />

          {/* Payment Methods */}
          <PaymentMethods />

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              icon={<Check className="w-5 h-5" />}
              onClick={handleCompleteTransaction}
              disabled={cartItems.length === 0}
            >
              Complete Sale
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              icon={<RotateCcw className="w-5 h-5" />}
              onClick={() => clearCart()}
              disabled={cartItems.length === 0}
            >
              Clear Cart
            </Button>
          </div>
        </div>
      </div>

      {/* Invoice Preview Section */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Invoice Preview</h2>
        <InvoicePreview invoiceNumber={invoiceNumber} />
      </div>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={showConfirmDialog}
        title="Complete Sale"
        description="Confirm this transaction and proceed with payment?"
        confirmText="Confirm"
        cancelText="Cancel"
        onConfirm={handleConfirmTransaction}
        onCancel={() => setShowConfirmDialog(false)}
      />

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Transaction Completed"
        closeButton={false}
        footer={
          <Button
            variant="primary"
            onClick={handleNewTransaction}
            className="w-full"
            icon={<Plus className="w-5 h-5" />}
          >
            New Transaction
          </Button>
        }
      >
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Sale Completed!</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Invoice {invoiceNumber} has been successfully processed.
          </p>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default POSPage;
