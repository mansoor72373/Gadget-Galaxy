import { useAppDispatch } from './useAppRedux';
import { placeOrder } from '../store/thunks/orders-thunks';
import type { ShippingAddress } from '../store/api/orders-api';
export function useCheckout() {
  const dispatch = useAppDispatch();
  return { placeOrder: (items: Array<{ productId: number; quantity: number }>, shippingAddress: ShippingAddress) => dispatch(placeOrder({ items, shippingAddress })).unwrap() };
}
