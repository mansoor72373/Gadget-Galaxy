import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchProductById, fetchProductReviews, fetchProducts, submitProductReview } from '../thunks/products-thunks';
import type { ProductReview } from '../api/products-api';

export interface ProductQueryState {
  items: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}
export interface ProductDetailsState {
  item: Product | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}
interface ProductsState { byQuery: Record<string, ProductQueryState>; details: Record<number, ProductDetailsState>; reviews: Record<number, { items: ProductReview[]; status: 'idle' | 'loading' | 'ready' | 'failed'; error: string | null }> }

const initialState: ProductsState = { byQuery: {}, details: {}, reviews: {} };
export const productQueryKey = (query: ProductQuery = {}) => JSON.stringify(query);
export const emptyQueryState: ProductQueryState = { items: [], status: 'idle', error: null };
export const emptyDetailsState: ProductDetailsState = { item: null, status: 'idle', error: null };

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProductError(state, action: PayloadAction<ProductQuery | undefined>) {
      const key = productQueryKey(action.payload);
      if (state.byQuery[key]) state.byQuery[key].error = null;
    },
  },
  extraReducers: (builder) => builder
    .addCase(fetchProducts.pending, (state, action) => {
      const key = productQueryKey(action.meta.arg);
      state.byQuery[key] = { ...(state.byQuery[key] || emptyQueryState), status: 'loading', error: null };
    })
    .addCase(fetchProducts.fulfilled, (state, action) => {
      const key = productQueryKey(action.meta.arg);
      state.byQuery[key] = { items: action.payload, status: 'succeeded', error: null };
    })
    .addCase(fetchProducts.rejected, (state, action) => {
      const key = productQueryKey(action.meta.arg);
      state.byQuery[key] = { ...(state.byQuery[key] || emptyQueryState), status: 'failed', error: action.payload || 'Could not load products.' };
    })
    .addCase(fetchProductById.pending, (state, action) => {
      state.details[action.meta.arg] = { ...(state.details[action.meta.arg] || emptyDetailsState), status: 'loading', error: null };
    })
    .addCase(fetchProductById.fulfilled, (state, action) => {
      state.details[action.meta.arg] = { item: action.payload, status: 'succeeded', error: null };
    })
    .addCase(fetchProductById.rejected, (state, action) => {
      state.details[action.meta.arg] = { ...(state.details[action.meta.arg] || emptyDetailsState), status: 'failed', error: action.payload || 'Could not load product details.' };
    })
    .addCase(fetchProductReviews.pending, (state, action) => { state.reviews[action.meta.arg] = { ...(state.reviews[action.meta.arg] || { items: [], status: 'idle', error: null }), status: 'loading', error: null }; })
    .addCase(fetchProductReviews.fulfilled, (state, action) => { state.reviews[action.meta.arg] = { items: action.payload, status: 'ready', error: null }; })
    .addCase(fetchProductReviews.rejected, (state, action) => { state.reviews[action.meta.arg] = { ...(state.reviews[action.meta.arg] || { items: [], status: 'idle' }), status: 'failed', error: action.payload || 'Could not load reviews.' }; })
    .addCase(submitProductReview.fulfilled, (state, action) => {
      const current = state.reviews[action.payload.productId];
      if (current) current.items = [action.payload, ...current.items.filter((review) => review.customerId !== action.payload.customerId)];
      const items = current?.items || [action.payload];
      const summary = { reviews: items.length, rating: Number((items.reduce((sum, review) => sum + review.rating, 0) / items.length).toFixed(1)) };
      const details = state.details[action.payload.productId];
      if (details?.item) Object.assign(details.item, summary);
      Object.values(state.byQuery).forEach((query) => { const product = query.items.find((item) => item.id === action.payload.productId); if (product) Object.assign(product, summary); });
    }),
});

export const { clearProductError } = productsSlice.actions;
export default productsSlice.reducer;
