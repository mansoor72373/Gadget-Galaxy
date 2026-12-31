import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/products-slice';
import notificationsReducer from './slices/notifications-slice';
import cartReducer from './slices/cart-slice';
import favoritesReducer from './slices/favorites-slice';
import { notificationListener } from './notification-listener';
import authReducer from './slices/auth-slice';
import managementReducer from './slices/management-slice';
import ordersReducer from './slices/orders-slice';

export const store = configureStore({
  reducer: { products: productsReducer, notifications: notificationsReducer, cart: cartReducer, favorites: favoritesReducer, auth: authReducer, management: managementReducer, orders: ordersReducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: true }).prepend(notificationListener.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

store.subscribe(() => {
  const state = store.getState();
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem('gadget-galaxy:cart', JSON.stringify(state.cart.items));
    localStorage.setItem('gadget-galaxy:favorites', JSON.stringify(state.favorites.items));
  } catch {
    // The in-memory Redux state remains usable when browser storage is unavailable.
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
