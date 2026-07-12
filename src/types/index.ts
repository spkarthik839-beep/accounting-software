/**
 * Global Types and Interfaces
 */

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'cashier' | 'accountant';
  avatar?: string;
  company?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  price: number;
  cost: number;
  gst: number;
  stock: number;
  status: 'active' | 'inactive' | 'discontinued';
  image?: string;
  createdAt: Date;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gstNumber?: string;
  credit: number;
  outstanding: number;
  totalPurchases: number;
  createdAt: Date;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gstNumber: string;
  outstanding: number;
  totalPurchases: number;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  items: InvoiceItem[];
  subtotal: number;
  gst: number;
  discount: number;
  total: number;
  status: 'draft' | 'paid' | 'pending' | 'cancelled';
  paymentMethod: 'cash' | 'upi' | 'card' | 'credit';
  createdAt: Date;
  dueDate?: Date;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  gst: number;
  total: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  items: PurchaseItem[];
  subtotal: number;
  gst: number;
  total: number;
  status: 'draft' | 'ordered' | 'received' | 'cancelled';
  createdAt: Date;
  receivedAt?: Date;
}

export interface PurchaseItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  gst: number;
  total: number;
}

export interface DashboardMetrics {
  todaysSales: number;
  monthlySales: number;
  revenue: number;
  profit: number;
  expenses: number;
  gstCollected: number;
  outstandingDue: number;
  lowStockItems: number;
}

export interface ChartData {
  label: string;
  value: number;
  date?: string;
}

export interface InventoryItem {
  id: string;
  productId: string;
  quantity: number;
  warehouse: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  lastUpdated: Date;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  description: string;
  date: Date;
  status: 'approved' | 'pending' | 'rejected';
}

export interface GSTSummary {
  period: string;
  gstCollected: number;
  gstPaid: number;
  netGST: number;
  taxableAmount: number;
}
