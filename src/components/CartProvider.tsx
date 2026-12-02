"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { customVariantId } from "@/data/customize";
import type { CartItem, Customization, Product, Variant } from "@/types";

interface CartContextType {
  items: CartItem[];
  ready: boolean;
  addItem: (product: Product, variant: Variant, customization?: Customization, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQty: (variantId: string, quantity: number) => void;
  clear: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const STORAGE_KEY = "cart";

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Carregar o carrinho salvo no navegador é a sincronização com um sistema externo (localStorage).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(loadCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback(
    (product: Product, variant: Variant, customization?: Customization, quantity = 1) => {
      // O identificador inclui estampa, cor, posição e tamanho: peças diferentes nunca se misturam.
      const id = customization
        ? customVariantId({
            slug: product.slug,
            stampId: customization.stampId,
            shirtColor: customization.shirtColor,
            position: customization.position,
            size: variant.size,
          })
        : variant.id;
      setItems((prev) => {
        const existing = prev.find((i) => i.variantId === id);
        if (existing) {
          return prev.map((i) =>
            i.variantId === id ? { ...i, quantity: Math.min(i.quantity + quantity, variant.stock) } : i
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId: id,
            name: product.name,
            size: variant.size,
            price: product.price,
            quantity: Math.min(quantity, variant.stock),
            stock: variant.stock,
            ...(customization ? { customization } : {}),
          },
        ];
      });
    },
    []
  );

  const removeItem = useCallback((variantId: string) => {
    setItems((prev) => prev.filter((i) => i.variantId !== variantId));
  }, []);

  const updateQty = useCallback(
    (variantId: string, quantity: number) => {
      if (!Number.isFinite(quantity) || quantity <= 0) {
        removeItem(variantId);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.variantId === variantId ? { ...i, quantity: Math.min(Math.floor(quantity), i.stock) } : i
        )
      );
    },
    [removeItem]
  );

  const clear = useCallback(() => setItems([]), []);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, ready, addItem, removeItem, updateQty, clear, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de um CartProvider");
  return ctx;
}
