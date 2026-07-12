/**
 * POS Cart Store
 * Using Zustand for cart state management
 */
import { create } from 'zustand';

export interface CartItem {
  productId: string;
  productName: string;
  sku: string;
  price: number;
  gst: number;
  quantity: number;
}

interface POSStore {
  cartItems: CartItem[];
  discount: number;
  paymentMethod: string | null;
  customerId: string | null;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setDiscount: (discount: number) => void;
  setPaymentMethod: (method: string) => void;
  setCustomerId: (customerId: string) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotalGST: () => number;
  getTotal: () => number;
}

export const usePOSStore = create<POSStore>((set, get) => ({
  cartItems: [],
  discount: 0,
  paymentMethod: null,
  customerId: null,

  addToCart: (item: CartItem) => {
    set((state) => {
      const existing = state.cartItems.find((i) => i.productId === item.productId);
      if (existing) {
        return {
          cartItems: state.cartItems.map((i) =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        };
      }
      return { cartItems: [...state.cartItems, item] };
    });
  },

  removeFromCart: (productId: string) => {
    set((state) => ({
      cartItems: state.cartItems.filter((i) => i.productId !== productId),
    }));
  },

  updateQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cartItems: state.cartItems.map((i) =>
        i.productId === productId ? { ...i, quantity } : i
      ),
    }));
  },

  setDiscount: (discount: number) => {
    set({ discount });
  },

  setPaymentMethod: (method: string) => {
    set({ paymentMethod: method });
  },

  setCustomerId: (customerId: string) => {
    set({ customerId });
  },

  clearCart: () => {
    set({
      cartItems: [],
      discount: 0,
      paymentMethod: null,
      customerId: null,
    });
  },

  getSubtotal: () => {
    return get().cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getTotalGST: () => {
    return get().cartItems.reduce(
      (sum, item) => sum + (item.price * item.quantity * item.gst) / 100,
      0
    );
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const gst = get().getTotalGST();
    const discountAmount = (subtotal * get().discount) / 100;
    return subtotal + gst - discountAmount;
  },
}));
