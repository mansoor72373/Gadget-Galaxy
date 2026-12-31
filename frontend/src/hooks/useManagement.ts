import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './useAppRedux';
import { addManagedCategory, addManagerAccount, changeOrderStatus, deleteManagedProduct, loadManagement, removeManagedCategory, saveManagedProduct } from '../store/thunks/management-thunks';
import type { ProductInput, ManagedOrder } from '../store/api/management-api';
export function useManagement(enabled = true) {
  const dispatch = useAppDispatch(); const state = useAppSelector((root) => root.management);
  useEffect(() => { if (enabled && state.status === 'idle') void dispatch(loadManagement()); }, [dispatch, enabled, state.status]);
  return { ...state, refresh: () => dispatch(loadManagement()), saveProduct: (product: ProductInput, id?: number) => dispatch(saveManagedProduct({ product, id })).unwrap(), deleteProduct: (id: number) => dispatch(deleteManagedProduct(id)).unwrap(), addCategory: (name: string, description: string) => dispatch(addManagedCategory({ name, description })).unwrap(), removeCategory: (id: number) => dispatch(removeManagedCategory(id)).unwrap(), updateOrder: (id: number, status: ManagedOrder['status']) => dispatch(changeOrderStatus({ id, status })).unwrap(), inviteManager: (displayName: string, email: string) => dispatch(addManagerAccount({ displayName, email })).unwrap() };
}
