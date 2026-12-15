/**
 * Shop cart with localStorage persistence.
 * Quantities are sets of proclamation prints, not individual sheets.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { SHOP_MAX_QUANTITY, getShopProduct } from "../data/shop";

const STORAGE_KEY = "shopCart";

export type CartItem = {
  productId: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    const items: CartItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const productId = (entry as { productId?: unknown }).productId;
      const quantity = (entry as { quantity?: unknown }).quantity;
      if (typeof productId !== "string" || !getShopProduct(productId)) continue;
      if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) {
        continue;
      }
      items.push({
        productId,
        quantity: Math.min(SHOP_MAX_QUANTITY, quantity),
      });
    }
    return items;
  } catch {
    return [];
  }
}

function clampAdd(quantity: number): number {
  if (!Number.isInteger(quantity) || quantity < 1) return 1;
  return Math.min(SHOP_MAX_QUANTITY, quantity);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* Storage can be unavailable in private mode. */
    }
  }, [items]);

  const addItem = useCallback((productId: string, quantity = 1) => {
    if (!getShopProduct(productId)) return;
    const add = clampAdd(quantity);
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (!existing) {
        return [...current, { productId, quantity: add }];
      }
      return current.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.min(SHOP_MAX_QUANTITY, item.quantity + add),
            }
          : item,
      );
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (!getShopProduct(productId)) return;
    setItems((current) => {
      if (!Number.isInteger(quantity) || quantity < 1) {
        return current.filter((item) => item.productId !== productId);
      }
      const nextQuantity = Math.min(SHOP_MAX_QUANTITY, quantity);
      const exists = current.some((item) => item.productId === productId);
      if (!exists) {
        return [...current, { productId, quantity: nextQuantity }];
      }
      return current.map((item) =>
        item.productId === productId ? { ...item, quantity: nextQuantity } : item,
      );
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({ items, itemCount, addItem, setQuantity, removeItem, clearCart }),
    [items, itemCount, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
