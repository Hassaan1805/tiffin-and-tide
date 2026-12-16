"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { reconcileLines, type CartLine } from "@/lib/cart";
import type { MenuCategory } from "@/types/menu";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  /** Adds qty of a line, merging with an identical line. */
  add: (line: CartLine) => void;
  /** Sets a line's quantity; 0 removes it. */
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  qtyForKey: (key: string) => number;
  qtyForItem: (itemId: string) => number;
  /** Last change, for the screen-reader live region. */
  announcement: string;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, lines: CartLine[]) {
  try {
    if (lines.length === 0) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(lines));
  } catch {
    // Private mode or storage full: the order still works for this visit.
  }
}

export function CartProvider({
  storageKey,
  categories,
  children,
}: {
  storageKey: string;
  categories: MenuCategory[];
  children: ReactNode;
}) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const loaded = useRef(false);

  // Restore a saved order once, checked against the current menu.
  useEffect(() => {
    setLines(reconcileLines(readStorage(storageKey), categories));
    loaded.current = true;
  }, [storageKey, categories]);

  useEffect(() => {
    if (loaded.current) writeStorage(storageKey, lines);
  }, [storageKey, lines]);

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.key === line.key);
      if (existing) return prev.map((l) => (l.key === line.key ? { ...l, qty: Math.min(l.qty + line.qty, 50) } : l));
      return [...prev, line];
    });
    setAnnouncement(`Added ${line.name} to your order`);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => {
      const line = prev.find((l) => l.key === key);
      if (line) setAnnouncement(qty <= 0 ? `Removed ${line.name}` : `${line.name}: ${qty}`);
      return qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 50) } : l));
    });
  }, []);

  const clear = useCallback(() => {
    setLines([]);
    setAnnouncement("Order cleared");
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.unitPrice, 0);
    return {
      lines,
      count,
      subtotal,
      add,
      setQty,
      clear,
      qtyForKey: (key) => lines.find((l) => l.key === key)?.qty ?? 0,
      qtyForItem: (itemId) => lines.filter((l) => l.itemId === itemId).reduce((n, l) => n + l.qty, 0),
      announcement,
    };
  }, [lines, add, setQty, clear, announcement]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
