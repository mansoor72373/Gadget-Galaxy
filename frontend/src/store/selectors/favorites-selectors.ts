import type { RootState } from '../store';

export const selectFavoriteProducts = (state: RootState) => state.favorites.items;
