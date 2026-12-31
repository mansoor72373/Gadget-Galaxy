import { useCallback } from 'react';
import { addProductToCart, removeProductFromCart, setCartItemQuantity } from '../store/slices/cart-slice';
import { selectCartItems } from '../store/selectors/cart-selectors';
import { useNotifications } from './useNotifications';
import { useAppDispatch, useAppSelector } from './useAppRedux';
import { useAuth } from './useAuth';
import { useLocation, useNavigate } from 'react-router-dom';

export function useCart() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);
  const { success } = useNotifications();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const saveToCart = useCallback((product: Product) => {
    if (!user) { navigate('/login', { state: { from: `${location.pathname}${location.search}`, intent: 'cart' } }); return; }
    dispatch(addProductToCart(product));
    success(`${product.name} added to your bag`);
  }, [dispatch, success, user, navigate, location.pathname, location.search]);
  const removeFromCart = useCallback((id: number) => dispatch(removeProductFromCart(id)), [dispatch]);
  const updateQuantity = useCallback((id: number, quantity: number) => dispatch(setCartItemQuantity({ id, quantity })), [dispatch]);
  return { cartItems, saveToCart, removeFromCart, updateQuantity };
}
