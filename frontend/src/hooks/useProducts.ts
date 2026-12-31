import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './useAppRedux';
import { selectProductsQuery } from '../store/selectors/products-selectors';
import { fetchProducts } from '../store/thunks/products-thunks';

export function useProducts(query: ProductQuery = {}) {
  const dispatch = useAppDispatch();
  const serializedQuery = JSON.stringify(query);
  const queryState = useAppSelector((state) => selectProductsQuery(state, JSON.parse(serializedQuery) as ProductQuery));
  const refetch = useCallback(() => dispatch(fetchProducts(JSON.parse(serializedQuery) as ProductQuery)), [dispatch, serializedQuery]);
  useEffect(() => { void refetch(); }, [refetch]);
  return { products: queryState.items, status: queryState.status, error: queryState.error, isLoading: queryState.status === 'loading', refetch };
}
