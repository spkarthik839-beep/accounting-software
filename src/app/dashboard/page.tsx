/**
 * Dashboard Page
 * Main dashboard with KPI cards, charts, and metrics
 */
'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import {
  Card,
  CardHeader,
  StatCard,
  ChartBarChart,
  ChartLineChart,
  Table,
  Badge,
  Button,
  Tabs,
  TabItem,
  NotificationPanel,
} from '@/components';
import {
  TrendingUp,
  AlertCircle,
  Package,
  Users,
  Truck,
  Download,
  Eye,
  Plus,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/utils/formatting';
import {
  dashboardMetrics,
  salesTrend,
  revenueTrend,
  recentBills,
  recentPurchases,
  lowStockItems,
  notifications,
  topSellingProducts,
  inventorySummary,
  customerSummary,
  supplierSummary,
} from '@/data/dashboard';

const DashboardPage: React.FC = () => {
  const [notifs, setNotifs] = useState(notifications);

  const handleDismissNotification = (id: string) => {
    setNotifs(notifs.filter((n) => n.id !== id));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifs(
      notifs.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const billColumns = [
    { key: 'invoiceNumber' as const, label: 'Invoice No.', sortable: true },
    { key: 'customer' as const, label: 'Customer', sortable: true },
    {
      key: 'amount' as const,
      label: 'Amount',
      render: (value: number) => formatCurrency(value),
    },
    {
      key: 'status' as const,
      label: 'Status',
      render: (value: string) => (
        <Badge
          variant={
            value === 'paid' ? 'success' : value === 'pending' ? 'warning' : 'danger'
          }
        >
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'date' as const,
      label: 'Date',
      render: (value: Date) => formatDate(value),
    },
  ];

  const purchaseColumns = [
    { key: 'poNumber' as const, label: 'PO No.', sortable: true },
    { key: 'supplier' as const, label: 'Supplier', sortable: true },
    {
      key: 'amount' as const,
      label: 'Amount',
      render: (value: number) => formatCurrency(value),
    },
    {
      key: 'status' as const,
      label: 'Status',
      render: (value: string) => (
        <Badge variant={value === 'received' ? 'success' : 'info'}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      ),
    },
    {
      key: 'date' as const,
      label: 'Date',
      render: (value: Date) => formatDate(value),
    },
  ];

  const topProductsColumns = [
    { key: 'name' as const, label: 'Product Name', sortable: true },
    { key: 'sales' as const, label: 'Sales Units', sortable: true },
    {
      key: 'revenue' as const,
      label: 'Revenue',
      render: (value: number) => formatCurrency(value),
    },
  ];

  const notificationTabs: TabItem[] = [
    {
      id: 'all',
      label: `All (${notifs.length})`,
      content: (
        <NotificationPanel
          notifications={notifs}
          onDismiss={handleDismissNotification}
          onMarkAsRead={handleMarkAsRead}
        />
      ),
    },
    {
      id: 'unread',
      label: `Unread (${notifs.filter((n) => !n.read).length})`,
      content: (
        <NotificationPanel
          notifications={notifs.filter((n) => !n.read)}
          onDismiss={handleDismissNotification}
          onMarkAsRead={handleMarkAsRead}
        />
      ),
    },
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Welcome back! Here's your business overview.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" icon={<Download className="w-5 h-5" />}>
              Export
            </Button>
            <Button variant="primary" icon={<Plus className="w-5 h-5" />}>
              New Invoice
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Today's Sales"
          value={dashboardMetrics.todaysSales}
          format="currency"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 12, direction: 'up' }}
        />
        <StatCard
          label="Monthly Sales"
          value={dashboardMetrics.monthlySales}
          format="currency"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 8, direction: 'up' }}
        />
        <StatCard
          label="Revenue"
          value={dashboardMetrics.revenue}
          format="currency"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 15, direction: 'up' }}
        />
        <StatCard
          label="Profit"
          value={dashboardMetrics.profit}
          format="currency"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 5, direction: 'down' }}
        />
      </div>

      {/* Second Row KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Expenses"
          value={dashboardMetrics.expenses}
          format="currency"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 3, direction: 'up' }}
        />
        <StatCard
          label="GST Collected"
          value={dashboardMetrics.gstCollected}
          format="currency"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 10, direction: 'up' }}
        />
        <StatCard
          label="Outstanding Due"
          value={dashboardMetrics.outstandingDue}
          format="currency"
          icon={<AlertCircle className="w-6 h-6" />}
          trend={{ value: 2, direction: 'up' }}
        />
        <StatCard
          label="Low Stock Items"
          value={dashboardMetrics.lowStockItems}
          format="number"
          suffix="items"
          icon={<Package className="w-6 h-6" />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales Trend Chart */}
        <Card hoverable padding="lg">
          <CardHeader
            title="Sales Trend"
            description="Weekly sales performance"
            action={
              <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                View All
              </Button>
            }
          />
          <ChartBarChart data={salesTrend} dataKey="sales" height={300} />
        </Card>

        {/* Revenue Chart */}
        <Card hoverable padding="lg">
          <CardHeader
            title="Revenue Trend"
            description="Monthly revenue performance"
            action={
              <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                View All
              </Button>
            }
          />
          <ChartLineChart data={revenueTrend} dataKey="revenue" height={300} />
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Inventory Summary */}
        <Card hoverable padding="lg">
          <CardHeader title="Inventory Summary" />
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Total Items</span>
              <span className="font-semibold text-lg">{inventorySummary.totalItems}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">In Stock</span>
              <Badge variant="success">{inventorySummary.inStock}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Low Stock</span>
              <Badge variant="warning">{inventorySummary.lowStock}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Out of Stock</span>
              <Badge variant="danger">{inventorySummary.outOfStock}</Badge>
            </div>
          </div>
        </Card>

        {/* Customer Summary */}
        <Card hoverable padding="lg">
          <CardHeader title="Customer Summary" />
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Total Customers</span>
              <span className="font-semibold text-lg">{customerSummary.totalCustomers}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Active</span>
              <Badge variant="success">{customerSummary.activeCustomers}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">New This Month</span>
              <Badge variant="info">{customerSummary.newThisMonth}</Badge>
            </div>
          </div>
        </Card>

        {/* Supplier Summary */}
        <Card hoverable padding="lg">
          <CardHeader title="Supplier Summary" />
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Total Suppliers</span>
              <span className="font-semibold text-lg">{supplierSummary.totalSuppliers}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Active</span>
              <Badge variant="success">{supplierSummary.activeSuppliers}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Outstanding</span>
              <span className="font-semibold text-lg">
                {formatCurrency(supplierSummary.outstanding)}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Bills */}
        <Card hoverable padding="lg">
          <CardHeader
            title="Recent Bills"
            description="Latest invoices"
            action={
              <Button variant="ghost" size="sm">
                View All
              </Button>
            }
          />
          <Table columns={billColumns} data={recentBills} />
        </Card>

        {/* Recent Purchases */}
        <Card hoverable padding="lg">
          <CardHeader
            title="Recent Purchases"
            description="Latest purchase orders"
            action={
              <Button variant="ghost" size="sm">
                View All
              </Button>
            }
          />
          <Table columns={purchaseColumns} data={recentPurchases} />
        </Card>
      </div>

      {/* Top Selling Products & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Top Products */}
        <div className="lg:col-span-2">
          <Card hoverable padding="lg">
            <CardHeader
              title="Top Selling Products"
              description="Best performing products"
              action={
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              }
            />
            <Table columns={topProductsColumns} data={topSellingProducts} />
          </Card>
        </div>

        {/* Notifications */}
        <Card hoverable padding="lg">
          <CardHeader title="Notifications" />
          <Tabs tabs={notificationTabs} />
        </Card>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;
