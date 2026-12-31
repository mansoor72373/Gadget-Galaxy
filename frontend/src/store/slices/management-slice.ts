import { createSlice } from '@reduxjs/toolkit';
import { Category, ManagedOrder, ManagedProduct } from '../api/management-api';
import { addManagedCategory, changeOrderStatus, deleteManagedProduct, loadManagement, removeManagedCategory, saveManagedProduct } from '../thunks/management-thunks';
interface State { products: ManagedProduct[]; categories: Category[]; orders: ManagedOrder[]; status: 'idle' | 'loading' | 'ready' | 'failed'; error: string | null }
const slice = createSlice({ name: 'management', initialState: { products: [], categories: [], orders: [], status: 'idle', error: null } as State, reducers: {}, extraReducers: (builder) => builder
  .addCase(loadManagement.pending, (state) => { state.status = 'loading'; state.error = null; })
  .addCase(loadManagement.fulfilled, (state, action) => { [state.products, state.categories, state.orders] = action.payload; state.status = 'ready'; })
  .addCase(loadManagement.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload as string || 'Could not load management data.'; })
  .addCase(saveManagedProduct.fulfilled, (state, action) => { const i = state.products.findIndex((product) => product.id === action.payload.id); if (i < 0) state.products.unshift(action.payload); else state.products[i] = action.payload; })
  .addCase(deleteManagedProduct.fulfilled, (state, action) => { state.products = state.products.filter((item) => item.id !== action.payload); })
  .addCase(addManagedCategory.fulfilled, (state, action) => { state.categories.push(action.payload); state.categories.sort((a, b) => a.name.localeCompare(b.name)); })
  .addCase(removeManagedCategory.fulfilled, (state, action) => { state.categories = state.categories.filter((item) => item.id !== action.payload); })
  .addCase(changeOrderStatus.fulfilled, (state, action) => { const i = state.orders.findIndex((item) => item.id === action.payload.id); if (i >= 0) state.orders[i] = action.payload; }) });
export default slice.reducer;
