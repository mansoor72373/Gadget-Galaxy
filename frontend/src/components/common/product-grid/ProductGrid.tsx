import React, { useCallback, useState } from 'react';
import ProductCard from '../product-card/product-card';
import ProductDetailsModal from '../../../features/products/components/ProductDetailsModal';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  onAddToCart?: (product: Product) => void;
  onAddToFavorites?: (product: Product) => void;
}

export default function ProductGrid({ products, emptyMessage = 'No products found.', onAddToCart, onAddToFavorites }: ProductGridProps) {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const closeDetails = useCallback(() => setSelectedProductId(null), []);

  return <>
    {!products.length ? <div className="rounded-3xl border border-white/10 bg-white/[0.035] px-6 py-14 text-center"><p className="text-sm font-medium text-slate-300">{emptyMessage}</p></div> : <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2 xl:gap-5">{products.map((product) => <ProductCard key={product.id} product={product} onOpenDetails={(item) => setSelectedProductId(item.id)} onAddToCart={onAddToCart} onAddToFavorites={onAddToFavorites} />)}</div>}
    {selectedProductId !== null && <ProductDetailsModal productId={selectedProductId} onClose={closeDetails} />}
  </>;
}
