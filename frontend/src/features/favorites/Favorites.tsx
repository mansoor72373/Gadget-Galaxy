import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import ProductCard from '../../components/common/product-card/product-card';
import { useFavorites } from '../../hooks/useFavorites';
import { useAuth } from '../../hooks/useAuth';

export default function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites();
  const { user, status } = useAuth();
  if (!user && status !== 'anonymous') return <main className="grid min-h-[65vh] place-items-center bg-[#080d18] text-sm text-slate-300"><p role="status">Loading your saved items…</p></main>;
  if (!user) return <Navigate to="/login" replace state={{ from: '/favorites' }} />;
  return <main className="min-h-[70vh] bg-[#080d18] px-4 py-10 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl">
    <p className="text-xs font-bold uppercase tracking-[0.22em] text-pink-300">Saved for later</p><h1 className="mb-7 mt-2 text-3xl font-bold tracking-tight">Your favorites <span className="ml-2 text-base font-medium text-slate-500">{favorites.length}</span></h1>
    {favorites.length ? <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">{favorites.map((product) => <div key={product.id}><ProductCard product={product} showActions={false} /><button type="button" onClick={() => removeFromFavorites(product.id)} className="mt-2 rounded-xl border border-rose-200/10 bg-rose-300/[0.06] px-4 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-300/10">Remove from favorites</button></div>)}</div> : <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#151e2f] to-[#0e1523] p-8"><p className="text-slate-300">Save the things you love and find them here later.</p><Link to="/shop" className="mt-5 inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950">Explore the shop ↗</Link></div>}
  </div></main>;
}
