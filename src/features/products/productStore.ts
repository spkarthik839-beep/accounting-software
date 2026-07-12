/**
 * Product Store using Zustand
 */
import { create } from 'zustand';

interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  price: number;
  cost: number;
  gst: number;
  stock: number;
  minStock: number;
  description: string;
  status: 'active' | 'inactive';
}

interface ProductStore {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProduct: (id: string) => Product | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
  updateStock: (productId: string, quantity: number) => void;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],

  addProduct: (product: Product) => {
    set((state) => ({ products: [...state.products, product] }));
  },

  updateProduct: (id: string, updates: Partial<Product>) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  },

  deleteProduct: (id: string) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },

  getProduct: (id: string) => {
    return get().products.find((p) => p.id === id);
  },

  getProductsByCategory: (categoryId: string) => {
    return get().products.filter((p) => p.category === categoryId);
  },

  updateStock: (productId: string, quantity: number) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, p.stock + quantity) } : p
      ),
    }));
  },
}));
