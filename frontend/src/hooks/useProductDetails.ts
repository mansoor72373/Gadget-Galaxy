import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from './useAppRedux';
import { selectProductDetails } from '../store/selectors/products-selectors';
import { fetchProductById } from '../store/thunks/products-thunks';
import { useCart } from './useCart';
import { useFavorites } from './useFavorites';

export function useProductDetails(id: number, onClose?: () => void) {
  const dispatch = useAppDispatch();
  const details = useAppSelector((state) => selectProductDetails(state, id));
  const refetch = useCallback(() => dispatch(fetchProductById(id)), [dispatch, id]);
  useEffect(() => { void refetch(); }, [refetch]);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { saveToCart } = useCart();
  const { saveToFavorites } = useFavorites();
  const product = details.item;
  const galleryImages = useMemo(() => product ? Array.from(new Set([product.image, ...(product.images || [])])) : [], [product]);
  useEffect(() => setActiveImageIndex(0), [id]);
  useEffect(() => {
    if (!onClose) return undefined;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (galleryImages.length > 1 && event.key === 'ArrowRight') setActiveImageIndex((index) => (index + 1) % galleryImages.length);
      if (galleryImages.length > 1 && event.key === 'ArrowLeft') setActiveImageIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => { window.removeEventListener('keydown', handleKey); previousFocus?.focus(); };
  }, [galleryImages.length, onClose]);
  const showPreviousImage = useCallback(() => setActiveImageIndex((index) => (index - 1 + galleryImages.length) % galleryImages.length), [galleryImages.length]);
  const showNextImage = useCallback(() => setActiveImageIndex((index) => (index + 1) % galleryImages.length), [galleryImages.length]);
  const selectImage = useCallback((index: number) => setActiveImageIndex(index), []);
  const saveCurrentProductToCart = useCallback(() => { if (product?.inStock) saveToCart(product); }, [product, saveToCart]);
  const saveCurrentProductToFavorites = useCallback(() => { if (product) saveToFavorites(product); }, [product, saveToFavorites]);
  return {
    product, status: details.status, error: details.error, isLoading: details.status === 'loading', refetch,
    closeButton, galleryImages, activeImageIndex, selectImage, showPreviousImage, showNextImage,
    saveToCart: saveCurrentProductToCart, saveToFavorites: saveCurrentProductToFavorites,
  };
}
