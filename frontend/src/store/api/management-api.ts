import { apiClient } from '../../services/http/api-client';
export interface Category { id: number; name: string; slug: string; description: string }
export interface ManagedProduct { id: number; name: string; description: string; price: number; brand: string; image: string; images: string[]; stockQuantity: number; inStock: boolean; featured: boolean; categoryId: number | null; rating: number; reviews: number }
export interface ManagedOrder { id: number; status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'; total: number; items: Array<{ productId: number; name: string; quantity: number; price: number }>; shippingAddress: { name: string; email: string; address: string; city: string; postalCode: string; country: string }; createdAt: string }
export type ProductInput = Omit<ManagedProduct, 'id' | 'inStock'>;
export const managementApi = {
  async categories() { return (await apiClient.get<Category[]>('/categories')).data; },
  async createCategory(input: { name: string; description: string }) { return (await apiClient.post<Category>('/categories', input)).data; },
  async removeCategory(id: number) { await apiClient.delete(`/categories/${id}`); },
  async products() { return (await apiClient.get<ManagedProduct[]>('/products')).data; },
  async saveProduct(input: ProductInput, id?: number) { return (await (id ? apiClient.put<ManagedProduct>(`/products/${id}`, input) : apiClient.post<ManagedProduct>('/products', input))).data; },
  async removeProduct(id: number) { await apiClient.delete(`/products/${id}`); },
  async orders() { return (await apiClient.get<ManagedOrder[]>('/orders')).data; },
  async updateOrder(id: number, status: ManagedOrder['status']) { return (await apiClient.patch<ManagedOrder>(`/orders/${id}/status`, { status })).data; },
};
