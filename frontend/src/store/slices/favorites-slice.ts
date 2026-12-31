import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState { items: Product[] }

function loadFavorites(): Product[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const stored = localStorage.getItem('gadget-galaxy:favorites');
    return stored ? JSON.parse(stored) as Product[] : [];
  } catch {
    return [];
  }
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { items: loadFavorites() } as FavoritesState,
  reducers: {
    addProductToFavorites(state, action: PayloadAction<Product>) {
      if (!state.items.some((item) => item.id === action.payload.id)) state.items.push(action.payload);
    },
    removeProductFromFavorites(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addProductToFavorites, removeProductFromFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
