import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// A cart line is unique per (productId, size, color).
function lineKey(item) {
  return `${item.productId}__${item.size || ''}__${item.color || ''}`;
}

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const key = lineKey(item);
          const existing = state.items.find((i) => lineKey(i) === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                lineKey(i) === key
                  ? { ...i, quantity: Math.min(i.quantity + item.quantity, 999) }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...item, key }] };
        }),

      updateQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.key === key ? { ...i, quantity } : i))
            .filter((i) => i.quantity > 0),
        })),

      removeItem: (key) =>
        set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

      clear: () => set({ items: [] }),

      // Derived totals
      totalQuantity: () => get().items.reduce((s, i) => s + i.quantity, 0),
      totalAmount: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
    }),
    {
      name: 'shona-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
