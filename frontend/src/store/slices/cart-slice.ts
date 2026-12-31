import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartState { items: CartItem[] }

function loadCart(): CartItem[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const stored = localStorage.getItem('gadget-galaxy:cart');
    return stored ? JSON.parse(stored) as CartItem[] : [];
  } catch {
    return [];
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: loadCart() } as CartState,
  reducers: {
    addProductToCart(state, action: PayloadAction<Product>) {
      const item = state.items.find((entry) => entry.id === action.payload.id);
      if (item) item.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    removeProductFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setCartItemQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const item = state.items.find((entry) => entry.id === action.payload.id);
      if (item && Number.isFinite(action.payload.quantity) && Number.isInteger(action.payload.quantity)) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
  },
});

export const { addProductToCart, removeProductFromCart, setCartItemQuantity } = cartSlice.actions;
export default cartSlice.reducer;
