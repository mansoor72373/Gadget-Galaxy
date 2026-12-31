import { useCallback } from 'react';
import { addProductToFavorites, removeProductFromFavorites } from '../store/slices/favorites-slice';
import { selectFavoriteProducts } from '../store/selectors/favorites-selectors';
import { useNotifications } from './useNotifications';
import { useAppDispatch, useAppSelector } from './useAppRedux';
import { useAuth } from './useAuth';
import { useLocation, useNavigate } from 'react-router-dom';

export function useFavorites() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavoriteProducts);
  const { success } = useNotifications();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const saveToFavorites = useCallback((product: Product) => {
    if (!user) { navigate('/login', { state: { from: `${location.pathname}${location.search}`, intent: 'favorites' } }); return; }
    dispatch(addProductToFavorites(product));
    success(`${product.name} saved to favorites`);
  }, [dispatch, success, user, navigate, location.pathname, location.search]);
  const removeFromFavorites = useCallback((id: number) => dispatch(removeProductFromFavorites(id)), [dispatch]);
  return { favorites, saveToFavorites, removeFromFavorites };
}
