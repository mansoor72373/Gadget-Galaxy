import { useEffect } from 'react';
import { fetchCustomerOrders } from '../store/thunks/orders-thunks';
import { useAppDispatch, useAppSelector } from './useAppRedux';
export function useCustomerOrders(enabled: boolean) {
  const dispatch = useAppDispatch();
  const orders = useAppSelector((state) => state.orders.items);
  const status = useAppSelector((state) => state.orders.status);
  const error = useAppSelector((state) => state.orders.error);
  useEffect(() => { if (enabled && status === 'idle') void dispatch(fetchCustomerOrders()); }, [dispatch, enabled, status]);
  return { orders, status, error, refresh: () => dispatch(fetchCustomerOrders()) };
}
