import { apiClient } from '../../services/http/api-client';
export interface ProductReview { id: number; productId: number; customerId: number; customerName: string; orderId: number; rating: number; title: string | null; body: string | null; createdAt: string }

export const productsApi = {
  async list(query: ProductQuery = {}): Promise<Product[]> {
    const response = await apiClient.get<Product[]>('/products', { params: query });
    return response.data;
  },
  async getById(id: number): Promise<Product> {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  },
  async reviews(id: number): Promise<ProductReview[]> { return (await apiClient.get<ProductReview[]>(`/products/${id}/reviews`)).data; },
  async createReview(id: number, input: { orderId: number; rating: number; title?: string; body?: string }): Promise<ProductReview> { return (await apiClient.post<ProductReview>(`/products/${id}/reviews`, input)).data; },
};
