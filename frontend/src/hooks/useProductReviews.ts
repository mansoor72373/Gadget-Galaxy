import { useCallback, useEffect } from 'react';
import { fetchProductReviews, submitProductReview } from '../store/thunks/products-thunks';
import { useAppDispatch, useAppSelector } from './useAppRedux';
export function useProductReviews(productId: number) {
  const dispatch = useAppDispatch();
  const data = useAppSelector((state) => state.products.reviews[productId] || { items: [], status: 'idle' as const, error: null });
  useEffect(() => { if (data.status === 'idle') void dispatch(fetchProductReviews(productId)); }, [data.status, dispatch, productId]);
  const submit = useCallback((input: { orderId: number; rating: number; title?: string; body?: string }) => dispatch(submitProductReview({ productId, ...input })).unwrap(), [dispatch, productId]);
  const refresh = useCallback(() => dispatch(fetchProductReviews(productId)), [dispatch, productId]);
  return { ...data, submit, refresh };
}
