import { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import type { Product } from '../data/products';

export type CartItem = { product: Product; qty: number };

type CartValue = {
  items: CartItem[];
  addToCart: (p: Product, qty?: number) => void;
  changeQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  total: number;
  count: number;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (p: Product, qty = 1) =>
    setItems((prev) => {
      const found = prev.find((i) => i.product.id === p.id);
      if (found) return prev.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { product: p, qty }];
    });

  const changeQty = (id: string, delta: number) =>
    setItems((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );

  const removeItem = (id: string) => setItems((prev) => prev.filter((i) => i.product.id !== id));
  const clearCart = () => setItems([]);

  const value = useMemo<CartValue>(
    () => ({
      items, addToCart, changeQty, removeItem, clearCart,
      total: items.reduce((s, i) => s + i.product.price * i.qty, 0),
      count: items.reduce((s, i) => s + i.qty, 0),
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart CartProvider ішінде қолданылуы керек');
  return ctx;
}
