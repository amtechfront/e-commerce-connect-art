"use client";

import { createContext, useContext, useMemo } from "react";
import type { Product, Stamp } from "@/types";

interface CatalogContextType {
  products: Product[];
  stamps: Stamp[];
  getProduct: (id: string) => Product | undefined;
  getStamp: (id: string) => Stamp | undefined;
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

export function CatalogProvider({
  products,
  stamps,
  children,
}: {
  products: Product[];
  stamps: Stamp[];
  children: React.ReactNode;
}) {
  const value = useMemo<CatalogContextType>(
    () => ({
      products,
      stamps,
      getProduct: (id) => products.find((p) => p.id === id),
      getStamp: (id) => stamps.find((s) => s.id === id),
    }),
    [products, stamps]
  );
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog deve ser usado dentro de um CatalogProvider");
  return ctx;
}
