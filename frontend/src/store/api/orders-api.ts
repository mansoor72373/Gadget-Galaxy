import { apiClient } from '../../services/http/api-client';
import type { ManagedOrder } from './management-api';
export interface ShippingAddress { name: string; email: string; address: string; city: string; postalCode: string; country: string }
export const ordersApi = {
  async list() { return (await apiClient.get<ManagedOrder[]>('/orders')).data; },
  async create(items: Array<{ productId: number; quantity: number }>, shippingAddress: ShippingAddress) { return (await apiClient.post<ManagedOrder>('/orders', { items, shippingAddress })).data; },
};
