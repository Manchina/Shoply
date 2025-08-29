import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      favorites: [],
      
      addToCart: (product, quantity = 1, selectedSize = '', selectedColor = '') => {
        const { items } = get();
        const existingItemIndex = items.findIndex(
          item => 
            item.id === product.id && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
        );

        if (existingItemIndex > -1) {
          set({
            items: items.map((item, index) =>
              index === existingItemIndex
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [...items, {
              ...product,
              quantity,
              selectedSize,
              selectedColor,
              cartId: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
            }],
          });
        }
      },

      updateQuantity: (cartId, newQuantity) => {
        if (newQuantity <= 0) {
          get().removeFromCart(cartId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.cartId === cartId ? { ...item, quantity: newQuantity } : item
          ),
        });
      },

      removeFromCart: (cartId) => {
        set({
          items: get().items.filter(item => item.cartId !== cartId),
        });
      },

      clearCart: () => set({ items: [] }),

      toggleFavorite: (productId) => {
        const { favorites } = get();
        set({
          favorites: favorites.includes(productId)
            ? favorites.filter(id => id !== productId)
            : [...favorites, productId],
        });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getItemCount: (productId, selectedSize = '', selectedColor = '') => {
        const item = get().items.find(
          item => 
            item.id === productId && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
        );
        return item ? item.quantity : 0;
      },
    }),
    {
      name: 'cart-storage', 
    }
  )
);

export default useCartStore;