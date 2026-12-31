import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ManagedOrder } from '../api/management-api';
import { fetchCustomerOrders, placeOrder } from '../thunks/orders-thunks';
interface OrdersState { items: ManagedOrder[]; status: 'idle' | 'loading' | 'ready' | 'failed'; error: string | null }
const initialState: OrdersState = { items: [], status: 'idle', error: null };
const ordersSlice = createSlice({ name: 'orders', initialState, reducers: { clearCustomerOrders: (state) => { state.items = []; state.status = 'idle'; state.error = null; } }, extraReducers: (builder) => builder
  .addCase(fetchCustomerOrders.pending, (state) => { state.status = 'loading'; state.error = null; })
  .addCase(fetchCustomerOrders.fulfilled, (state, action: PayloadAction<ManagedOrder[]>) => { state.items = action.payload; state.status = 'ready'; })
  .addCase(fetchCustomerOrders.rejected, (state, action) => { state.status = 'failed'; state.error = typeof action.payload === 'string' ? action.payload : 'Unable to load your orders.'; })
  .addCase(placeOrder.fulfilled, (state, action) => { state.items = [action.payload, ...state.items]; }) });
export const { clearCustomerOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
