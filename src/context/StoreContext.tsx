'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { calculateCartTotals, type CartTotals } from '@/lib/pricing';
import type { CartItem, Product, ProductVariant } from '@/types/store';

const CART_STORAGE_KEY = 'kinetix_v3_cart';
const COMPARE_STORAGE_KEY = 'kinetix_v3_compare';
const MAX_COMPARE_ITEMS = 3;

export interface AddCartEntry {
  product: Product;
  variant: ProductVariant;
  flavor: string;
  isSubscription?: boolean;
  fromStack?: boolean;
  quantity?: number;
}

export interface ToastNotice {
  id: number;
  message: string;
  detail?: string;
}

interface PersistedState {
  items: CartItem[];
  compareIds: string[];
}

const EMPTY_PERSISTED: PersistedState = { items: [], compareIds: [] };

let cachedState: PersistedState | null = null;
const listeners = new Set<() => void>();

function parseStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as CartItem).key === 'string' &&
        typeof (item as CartItem).productId === 'string' &&
        typeof (item as CartItem).unitPriceDop === 'number' &&
        typeof (item as CartItem).quantity === 'number' &&
        (item as CartItem).quantity > 0
    );
  } catch {
    return [];
  }
}

function parseStoredCompare(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((id): id is string => typeof id === 'string')
      .slice(0, MAX_COMPARE_ITEMS);
  } catch {
    return [];
  }
}

function getClientSnapshot(): PersistedState {
  if (cachedState === null) {
    cachedState = {
      items: parseStoredCart(),
      compareIds: parseStoredCompare(),
    };
  }
  return cachedState;
}

function getServerSnapshot(): PersistedState {
  return EMPTY_PERSISTED;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeStore(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (
      event.key === CART_STORAGE_KEY ||
      event.key === COMPARE_STORAGE_KEY
    ) {
      cachedState = {
        items: parseStoredCart(),
        compareIds: parseStoredCompare(),
      };
      emitChange();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

function mutatePersisted(
  updater: (prev: PersistedState) => PersistedState
): void {
  const prev = getClientSnapshot();
  const next = updater(prev);
  cachedState = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next.items));
      window.localStorage.setItem(
        COMPARE_STORAGE_KEY,
        JSON.stringify(next.compareIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  emitChange();
}

interface StoreContextValue {
  items: CartItem[];
  totals: CartTotals;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  compareIds: string[];
  isCompareOpen: boolean;
  toast: ToastNotice | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openCompare: () => void;
  closeCompare: () => void;
  addToCart: (entry: AddCartEntry, openDrawer?: boolean) => void;
  addMultipleToCart: (entries: AddCartEntry[], openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  toggleItemSubscription: (key: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleCompare: (productId: string) => void;
  removeCompare: (productId: string) => void;
  clearCompare: () => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function makeItemKey(
  productId: string,
  variantId: string,
  flavor: string,
  isSubscription: boolean
): string {
  return `${productId}__${variantId}__${flavor}__${isSubscription ? 'sub' : 'once'}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const { items, compareIds } = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  // Global Cmd/Ctrl + K instant search shortcut (0ms open, per emil-design-eng)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCartOpen(false);
        setIsCompareOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string, detail?: string) => {
    setToast({ id: Date.now(), message, detail });
  }, []);

  const addMultipleToCart = useCallback(
    (entries: AddCartEntry[], openDrawer = false) => {
      if (entries.length === 0) return;

      mutatePersisted((prev) => {
        const nextItems = [...prev.items];
        for (const entry of entries) {
          const isSub = Boolean(entry.isSubscription);
          const qtyToAdd =
            entry.quantity && entry.quantity > 0 ? entry.quantity : 1;
          const key = makeItemKey(
            entry.product.id,
            entry.variant.id,
            entry.flavor,
            isSub
          );
          const idx = nextItems.findIndex((item) => item.key === key);
          if (idx >= 0) {
            const current = nextItems[idx]!;
            nextItems[idx] = {
              ...current,
              quantity: current.quantity + qtyToAdd,
              fromStack: current.fromStack || entry.fromStack,
            };
          } else {
            nextItems.push({
              key,
              productId: entry.product.id,
              slug: entry.product.slug,
              variantId: entry.variant.id,
              name: entry.product.shortName,
              brand: entry.product.brand,
              category: entry.product.category,
              sizeLabel: entry.variant.sizeLabel,
              flavor: entry.flavor,
              servings: entry.variant.servings,
              unitPriceDop: entry.variant.priceDop,
              quantity: qtyToAdd,
              image: entry.product.cutoutImage ?? entry.product.image,
              isSubscription: isSub,
              fromStack: entry.fromStack,
            });
          }
        }
        return { ...prev, items: nextItems };
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else if (entries.length === 1) {
        const first = entries[0]!;
        showToast(
          `Añadido: ${first.product.shortName}`,
          `${first.variant.sizeLabel} · ${first.flavor}${first.isSubscription ? ' · Reposición 30d' : ''}`
        );
      } else {
        showToast(
          `Protocolo añadido (${entries.length} productos)`,
          'Descuento de stack aplicado automáticamente en tu bolsa.'
        );
      }
    },
    [showToast]
  );

  const addToCart = useCallback(
    (entry: AddCartEntry, openDrawer = false) => {
      addMultipleToCart([entry], openDrawer);
    },
    [addMultipleToCart]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    mutatePersisted((prev) => ({
      ...prev,
      items: prev.items
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0),
    }));
  }, []);

  const toggleItemSubscription = useCallback((key: string) => {
    mutatePersisted((prev) => {
      const target = prev.items.find((item) => item.key === key);
      if (!target) return prev;
      const nextSub = !target.isSubscription;
      const nextKey = makeItemKey(
        target.productId,
        target.variantId,
        target.flavor,
        nextSub
      );
      const existing = prev.items.find((item) => item.key === nextKey);
      const nextItems = existing
        ? prev.items
            .filter((item) => item.key !== key)
            .map((item) =>
              item.key === nextKey
                ? { ...item, quantity: item.quantity + target.quantity }
                : item
            )
        : prev.items.map((item) =>
            item.key === key
              ? { ...item, key: nextKey, isSubscription: nextSub }
              : item
          );
      return { ...prev, items: nextItems };
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    mutatePersisted((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.key !== key),
    }));
  }, []);

  const clearCart = useCallback(() => {
    mutatePersisted((prev) => ({ ...prev, items: [] }));
  }, []);

  const toggleCompare = useCallback(
    (productId: string) => {
      let limitHit = false;
      mutatePersisted((prev) => {
        if (prev.compareIds.includes(productId)) {
          return {
            ...prev,
            compareIds: prev.compareIds.filter((id) => id !== productId),
          };
        }
        if (prev.compareIds.length >= MAX_COMPARE_ITEMS) {
          limitHit = true;
          return prev;
        }
        return { ...prev, compareIds: [...prev.compareIds, productId] };
      });
      if (limitHit) {
        showToast(
          'Límite del comparador alcanzado',
          'Puedes comparar hasta 3 suplementos simultáneamente.'
        );
      }
    },
    [showToast]
  );

  const removeCompare = useCallback((productId: string) => {
    mutatePersisted((prev) => ({
      ...prev,
      compareIds: prev.compareIds.filter((id) => id !== productId),
    }));
  }, []);

  const clearCompare = useCallback(() => {
    mutatePersisted((prev) => ({ ...prev, compareIds: [] }));
    setIsCompareOpen(false);
  }, []);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const value = useMemo<StoreContextValue>(
    () => ({
      items,
      totals,
      isCartOpen,
      isSearchOpen,
      compareIds,
      isCompareOpen,
      toast,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openCompare: () => setIsCompareOpen(true),
      closeCompare: () => setIsCompareOpen(false),
      addToCart,
      addMultipleToCart,
      updateQuantity,
      toggleItemSubscription,
      removeItem,
      clearCart,
      toggleCompare,
      removeCompare,
      clearCompare,
      dismissToast: () => setToast(null),
    }),
    [
      items,
      totals,
      isCartOpen,
      isSearchOpen,
      compareIds,
      isCompareOpen,
      toast,
      addToCart,
      addMultipleToCart,
      updateQuantity,
      toggleItemSubscription,
      removeItem,
      clearCart,
      toggleCompare,
      removeCompare,
      clearCompare,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore debe usarse dentro de StoreProvider');
  }
  return ctx;
}
