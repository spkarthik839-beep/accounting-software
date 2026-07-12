/**
 * Dashboard Mock Data
 */
export const dashboardMetrics = {
  todaysSales: 45280,
  monthlySales: 892450,
  revenue: 1250000,
  profit: 285420,
  expenses: 125000,
  gstCollected: 125420,
  outstandingDue: 85000,
  lowStockItems: 12,
};

export const salesTrend = [
  { name: 'Mon', sales: 2400, revenue: 2210 },
  { name: 'Tue', sales: 1398, revenue: 2290 },
  { name: 'Wed', sales: 9800, revenue: 2000 },
  { name: 'Thu', sales: 3908, revenue: 2108 },
  { name: 'Fri', sales: 4800, revenue: 2210 },
  { name: 'Sat', sales: 3800, revenue: 2290 },
  { name: 'Sun', sales: 4300, revenue: 2000 },
];

export const revenueTrend = [
  { name: 'Jan', revenue: 65000 },
  { name: 'Feb', revenue: 78000 },
  { name: 'Mar', revenue: 92000 },
  { name: 'Apr', revenue: 85000 },
  { name: 'May', revenue: 105000 },
  { name: 'Jun', revenue: 125000 },
];

export const categoryData = [
  { name: 'Electronics', value: 35 },
  { name: 'Clothing', value: 25 },
  { name: 'Groceries', value: 20 },
  { name: 'Others', value: 20 },
];

export const recentBills = [
  {
    id: '1',
    invoiceNumber: 'INV-001',
    customer: 'John Doe',
    amount: 5280,
    status: 'paid',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    invoiceNumber: 'INV-002',
    customer: 'Jane Smith',
    amount: 8450,
    status: 'pending',
    date: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: '3',
    invoiceNumber: 'INV-003',
    customer: 'ABC Store',
    amount: 12000,
    status: 'paid',
    date: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: '4',
    invoiceNumber: 'INV-004',
    customer: 'XYZ Retail',
    amount: 6850,
    status: 'overdue',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: '5',
    invoiceNumber: 'INV-005',
    customer: 'Tech Solutions',
    amount: 9200,
    status: 'paid',
    date: new Date(Date.now() - 48 * 60 * 60 * 1000),
  },
];

export const recentPurchases = [
  {
    id: '1',
    poNumber: 'PO-001',
    supplier: 'Supplier A',
    amount: 25000,
    status: 'received',
    date: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
  {
    id: '2',
    poNumber: 'PO-002',
    supplier: 'Supplier B',
    amount: 18500,
    status: 'ordered',
    date: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '3',
    poNumber: 'PO-003',
    supplier: 'Supplier C',
    amount: 32000,
    status: 'received',
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    poNumber: 'PO-004',
    supplier: 'Supplier A',
    amount: 15200,
    status: 'ordered',
    date: new Date(Date.now() - 48 * 60 * 60 * 1000),
  },
];

export const lowStockItems = [
  { id: '1', name: 'Product A', sku: 'SKU-001', stock: 5, threshold: 20 },
  { id: '2', name: 'Product B', sku: 'SKU-002', stock: 8, threshold: 30 },
  { id: '3', name: 'Product C', sku: 'SKU-003', stock: 3, threshold: 15 },
  { id: '4', name: 'Product D', sku: 'SKU-004', stock: 12, threshold: 25 },
];

export const notifications = [
  {
    id: '1',
    title: 'Low Stock Alert',
    message: 'Product A is running low on stock (5/20)',
    type: 'warning' as const,
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    read: false,
  },
  {
    id: '2',
    title: 'New Order',
    message: 'Order INV-005 has been placed by Tech Solutions',
    type: 'info' as const,
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: false,
  },
  {
    id: '3',
    title: 'Payment Received',
    message: 'Payment of ₹5,280 received from John Doe',
    type: 'success' as const,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: '4',
    title: 'Overdue Payment',
    message: 'Invoice INV-004 from XYZ Retail is overdue',
    type: 'error' as const,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
  },
];

export const topSellingProducts = [
  { id: '1', name: 'Product A', sales: 450, revenue: 45000 },
  { id: '2', name: 'Product B', sales: 380, revenue: 42000 },
  { id: '3', name: 'Product C', sales: 320, revenue: 38000 },
  { id: '4', name: 'Product D', sales: 290, revenue: 35000 },
  { id: '5', name: 'Product E', sales: 210, revenue: 28000 },
];

export const inventorySummary = {
  totalItems: 250,
  inStock: 200,
  lowStock: 35,
  outOfStock: 15,
};

export const customerSummary = {
  totalCustomers: 145,
  activeCustomers: 98,
  newThisMonth: 12,
  churn: 2,
};

export const supplierSummary = {
  totalSuppliers: 28,
  activeSuppliers: 22,
  outstanding: 8500,
};
