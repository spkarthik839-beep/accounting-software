/**
 * Inventory Management Page
 */
'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import {
  Card,
  CardHeader,
  Table,
  Badge,
  Button,
  Tabs,
  TabItem,
  Modal,
  Input,
} from '@/components';
import { inventoryHistory, lowStockAlerts, products } from '@/data/products';
import { formatDate } from '@/utils/formatting';
import { AlertCircle, TrendingDown, Package } from 'lucide-react';

const InventoryPage: React.FC = () => {
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [adjustmentQty, setAdjustmentQty] = useState('');
  const [adjustmentReason, setAdjustmentReason] = useState('');

  const handleAdjustment = () => {
    console.log({
      product: selectedProduct,
      quantity: adjustmentQty,
      reason: adjustmentReason,
    });
    setShowAdjustmentModal(false);
    setSelectedProduct('');
    setAdjustmentQty('');
    setAdjustmentReason('');
  };

  // Inventory Summary Stats
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + p.stock * p.price, 0);
  const lowStockCount = products.filter((p) => p.stock < p.minStock && p.stock > 0).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  // Inventory History Columns
  const historyColumns = [
    {
      key: 'reference' as const,
      label: 'Reference',
      sortable: true,
      render: (value: string) => (
        <span className="font-semibold text-gray-900 dark:text-white">{value}</span>
      ),
    },
    {
      key: 'type' as const,
      label: 'Type',
      render: (value: string) => (
        <Badge
          variant={
            value === 'purchase'
              ? 'success'
              : value === 'sale'
                ? 'info'
                : 'warning'
          }
        >
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'quantity' as const,
      label: 'Quantity',
      render: (value: number) => (
        <span className={value > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
          {value > 0 ? '+' : ''}{value}
        </span>
      ),
    },
    {
      key: 'date' as const,
      label: 'Date',
      render: (value: Date) => formatDate(value),
    },
    { key: 'notes' as const, label: 'Notes' },
  ];

  // Low Stock Alerts Columns
  const alertsColumns = [
    { key: 'productName' as const, label: 'Product', sortable: true },
    {
      key: 'currentStock' as const,
      label: 'Current Stock',
      render: (value: number) => <span className="font-semibold">{value}</span>,
    },
    {
      key: 'minStock' as const,
      label: 'Min Required',
      render: (value: number) => <span className="text-gray-600 dark:text-gray-400">{value}</span>,
    },
    {
      key: 'status' as const,
      label: 'Status',
      render: (value: string) => (
        <Badge variant={value === 'out_of_stock' ? 'danger' : 'warning'}>
          {value === 'out_of_stock' ? 'Out of Stock' : 'Low Stock'}
        </Badge>
      ),
    },
    {
      key: 'alertDate' as const,
      label: 'Alert Date',
      render: (value: Date) => formatDate(value),
    },
  ];

  const inventoryTabs: TabItem[] = [
    {
      id: 'history',
      label: 'Stock Movement',
      content: (
        <Card padding="lg">
          <Table columns={historyColumns} data={inventoryHistory} />
        </Card>
      ),
    },
    {
      id: 'alerts',
      label: `Low Stock (${lowStockAlerts.length})`,
      content: (
        <Card padding="lg">
          {lowStockAlerts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">No low stock alerts</p>
            </div>
          ) : (
            <Table columns={alertsColumns} data={lowStockAlerts} />
          )}
        </Card>
      ),
    },
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Inventory</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage inventory and stock levels
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowAdjustmentModal(true)}
          >
            Stock Adjustment
          </Button>
        </div>
      </div>

      {/* Inventory Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card hoverable padding="lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Stock</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                {totalStock}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">units</p>
            </div>
            <Package className="w-8 h-8 text-gray-300 dark:text-gray-600" />
          </div>
        </Card>

        <Card hoverable padding="lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Stock Value</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                ₹{(totalValue / 100000).toFixed(1)}L
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">estimated</p>
            </div>
            <Package className="w-8 h-8 text-gray-300 dark:text-gray-600" />
          </div>
        </Card>

        <Card hoverable padding="lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Low Stock Items</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">
                {lowStockCount}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">need reorder</p>
            </div>
            <TrendingDown className="w-8 h-8 text-yellow-300 dark:text-yellow-600" />
          </div>
        </Card>

        <Card hoverable padding="lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">
                {outOfStockCount}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">unavailable</p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-300 dark:text-red-600" />
          </div>
        </Card>
      </div>

      {/* Inventory Tabs */}
      <Card padding="lg">
        <Tabs tabs={inventoryTabs} />
      </Card>

      {/* Stock Adjustment Modal */}
      <Modal
        isOpen={showAdjustmentModal}
        onClose={() => setShowAdjustmentModal(false)}
        title="Stock Adjustment"
        size="md"
        footer={
          <div className="flex gap-3">
            <Button
              variant="ghost"
              onClick={() => setShowAdjustmentModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleAdjustment}
            >
              Adjust Stock
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Product
            </label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg"
            >
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Current: {p.stock})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Quantity Change"
            type="number"
            placeholder="Enter quantity (+ or -)"
            value={adjustmentQty}
            onChange={(e) => setAdjustmentQty(e.target.value)}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Reason
            </label>
            <select
              value={adjustmentReason}
              onChange={(e) => setAdjustmentReason(e.target.value)}
              className="w-full px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg"
            >
              <option value="">Select reason</option>
              <option value="damaged">Damaged</option>
              <option value="lost">Lost/Theft</option>
              <option value="expired">Expired</option>
              <option value="correction">Inventory Correction</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default InventoryPage;
