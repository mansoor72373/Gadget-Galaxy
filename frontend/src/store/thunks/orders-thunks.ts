import { createAsyncThunk } from '@reduxjs/toolkit';
import { getApiErrorMessage } from '../../utils/api-error';
import { ordersApi, ShippingAddress } from '../api/orders-api';
export const placeOrder = createAsyncThunk('orders/place', async (input: { items: Array<{ productId: number; quantity: number }>; shippingAddress: ShippingAddress }, { rejectWithValue }) => {
  try { return await ordersApi.create(input.items, input.shippingAddress); } catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
});
export const fetchCustomerOrders = createAsyncThunk('orders/list', async (_, { rejectWithValue }) => {
  try { return await ordersApi.list(); } catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
});
