import React from 'react';
import ProductGrid from '../../../components/common/product-grid/ProductGrid';
import { useProducts } from '../../../hooks/useProducts';

interface ProductCollectionPageProps {
  title: string;
  eyebrow: string;
  description: string;
  query: ProductQuery;
}

export default function ProductCollectionPage({ title, eyebrow, description, query }: ProductCollectionPageProps) {
  const { products, isLoading } = useProducts(query);
  return <main className="min-h-[70vh] bg-[#080d18] px-4 py-10 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl">
    <div className="relative mb-8 overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-[#16233a] via-[#111a2a] to-[#0d1422] px-6 py-9 sm:px-10 sm:py-12"><div aria-hidden="true" className="absolute -right-12 -top-28 h-72 w-72 rounded-full border border-cyan-200/10" /><p className="relative text-xs font-bold uppercase tracking-[0.23em] text-cyan-300">{eyebrow}</p><h1 className="relative mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1><p className="relative mt-3 max-w-xl text-sm leading-6 text-slate-400">{description}</p></div>
    {isLoading && products.length === 0 ? <div role="status" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((item) => <div key={item} className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.035]" />)}</div> : <ProductGrid products={products} emptyMessage="No products in this collection just yet." />}
  </div></main>;
}
