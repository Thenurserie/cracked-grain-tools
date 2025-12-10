/**
 * useCart Hook
 * Shopping cart state management with localStorage persistence
 * 
 * The Cracked Grain / The Nurserie - Bryant, AR
 */

import { useState, useEffect, useCallback, useMemo } from 'react';

// ============================================
// TYPES
// ============================================

export interface CartItem {
  id: string | number;
  productId: number;
  name: string;
  price: number; // In cents
  quantity: number;
  sku?: string;
  imageUrl?: string;
  weight?: number;
  maxQuantity?: number; // Stock limit
  category?: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  lastUpdated: number;
}

export interface CartTotals {
  subtotal: number;
  itemCount: number;
  totalWeight: number;
}

export interface UseCartReturn {
  // State
  items: CartItem[];
  isOpen: boolean;
  isEmpty: boolean;
  itemCount: number;
  subtotal: number;
  totalWeight: number;
  
  // Actions
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (itemId: string | number) => void;
  updateQuantity: (itemId: string | number, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  
  // Utilities
  getItem: (productId: number) => CartItem | undefined;
  isInCart: (productId: number) => boolean;
  getQuantity: (productId: number) => number;
}

// ============================================
// CONSTANTS
// ============================================

const CART_STORAGE_KEY = 'crackedGrain_cart';
const CART_VERSION = 1;

// ============================================
// INITIAL STATE
// ============================================

const initialState: CartState = {
  items: [],
  isOpen: false,
  lastUpdated: Date.now(),
};

// ============================================
// HOOK IMPLEMENTATION
// ============================================

export function useCart(): UseCartReturn {
  const [state, setState] = useState<CartState>(initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Version check for future migrations
        if (parsed.version === CART_VERSION) {
          setState(prev => ({
            ...prev,
            items: parsed.items || [],
            lastUpdated: parsed.lastUpdated || Date.now(),
          }));
        }
      }
    } catch (e) {
      console.error('Failed to load cart from storage:', e);
    }
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
        version: CART_VERSION,
        items: state.items,
        lastUpdated: state.lastUpdated,
      }));
    } catch (e) {
      console.error('Failed to save cart to storage:', e);
    }
  }, [state.items, state.lastUpdated]);

  // ============================================
  // COMPUTED VALUES
  // ============================================

  const totals = useMemo<CartTotals>(() => {
    return state.items.reduce(
      (acc, item) => ({
        subtotal: acc.subtotal + (item.price * item.quantity),
        itemCount: acc.itemCount + item.quantity,
        totalWeight: acc.totalWeight + ((item.weight || 0) * item.quantity),
      }),
      { subtotal: 0, itemCount: 0, totalWeight: 0 }
    );
  }, [state.items]);

  const isEmpty = state.items.length === 0;

  // ============================================
  // ACTIONS
  // ============================================

  const addItem = useCallback((item: Omit<CartItem, 'id'>) => {
    setState(prev => {
      const existingIndex = prev.items.findIndex(i => i.productId === item.productId);
      
      if (existingIndex >= 0) {
        // Update existing item quantity
        const updated = [...prev.items];
        const existing = updated[existingIndex];
        const newQuantity = existing.quantity + item.quantity;
        
        // Respect max quantity if set
        updated[existingIndex] = {
          ...existing,
          quantity: item.maxQuantity 
            ? Math.min(newQuantity, item.maxQuantity)
            : newQuantity,
        };
        
        return {
          ...prev,
          items: updated,
          lastUpdated: Date.now(),
        };
      }
      
      // Add new item
      return {
        ...prev,
        items: [...prev.items, {
          ...item,
          id: `${item.productId}-${Date.now()}`,
        }],
        lastUpdated: Date.now(),
      };
    });
  }, []);

  const removeItem = useCallback((itemId: string | number) => {
    setState(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId),
      lastUpdated: Date.now(),
    }));
  }, []);

  const updateQuantity = useCallback((itemId: string | number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setState(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId
          ? {
              ...item,
              quantity: item.maxQuantity
                ? Math.min(quantity, item.maxQuantity)
                : quantity,
            }
          : item
      ),
      lastUpdated: Date.now(),
    }));
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setState(prev => ({
      ...prev,
      items: [],
      lastUpdated: Date.now(),
    }));
  }, []);

  const toggleCart = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  const openCart = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: true }));
  }, []);

  const closeCart = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: false }));
  }, []);

  // ============================================
  // UTILITIES
  // ============================================

  const getItem = useCallback((productId: number): CartItem | undefined => {
    return state.items.find(item => item.productId === productId);
  }, [state.items]);

  const isInCart = useCallback((productId: number): boolean => {
    return state.items.some(item => item.productId === productId);
  }, [state.items]);

  const getQuantity = useCallback((productId: number): number => {
    const item = state.items.find(i => i.productId === productId);
    return item?.quantity || 0;
  }, [state.items]);

  // ============================================
  // RETURN
  // ============================================

  return {
    // State
    items: state.items,
    isOpen: state.isOpen,
    isEmpty,
    itemCount: totals.itemCount,
    subtotal: totals.subtotal,
    totalWeight: totals.totalWeight,
    
    // Actions
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    
    // Utilities
    getItem,
    isInCart,
    getQuantity,
  };
}

// ============================================
// CART CONTEXT (Optional - for global state)
// ============================================

import { createContext, useContext, ReactNode } from 'react';

const CartContext = createContext<UseCartReturn | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useCart();
  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext(): UseCartReturn {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}

export default useCart;
