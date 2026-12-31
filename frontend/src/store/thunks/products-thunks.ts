import { createAsyncThunk } from '@reduxjs/toolkit';
import { getApiErrorMessage } from '../../utils/api-error';
import { productsApi, ProductReview } from '../api/products-api';

export const fetchProducts = createAsyncThunk<Product[], ProductQuery | undefined, { rejectValue: string }>(
  'products/fetchProducts',
  async (query, { rejectWithValue }) => {
    try { return await productsApi.list(query); }
    catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
  },
);

export const fetchProductById = createAsyncThunk<Product, number, { rejectValue: string }>(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try { return await productsApi.getById(id); }
    catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
  },
);
export const fetchProductReviews = createAsyncThunk<ProductReview[], number, { rejectValue: string }>('products/reviews', async (id, { rejectWithValue }) => {
  try { return await productsApi.reviews(id); } catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
});
export const submitProductReview = createAsyncThunk<ProductReview, { productId: number; orderId: number; rating: number; title?: string; body?: string }, { rejectValue: string }>('products/submitReview', async ({ productId, ...input }, { rejectWithValue }) => {
  try { return await productsApi.createReview(productId, input); } catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
});
