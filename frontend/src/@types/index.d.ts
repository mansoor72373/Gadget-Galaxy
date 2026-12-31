export {};

declare global {
  interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    image: string;
    images?: string[];
    description?: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    featured?: boolean;
  }

  interface ProductQuery {
    search?: string;
    brand?: string[];
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    inStock?: boolean;
    sort?: 'price-asc' | 'price-desc' | 'rating-desc';
  }

  interface CartItem extends Product {
    quantity: number;
  }

  type NotificationType = 'error' | 'success' | 'info';

  interface NotificationItem {
    id: string;
    type: NotificationType;
    message: string;
  }
}
