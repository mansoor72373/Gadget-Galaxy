import React from 'react';

interface ProductCardProps {
  product: Product;
  onOpenDetails?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onAddToFavorites?: (product: Product) => void;
  showActions?: boolean;
}

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return <div className="flex items-center gap-1.5 text-xs"><span className="flex text-amber-400" aria-hidden="true">★★★★★</span><span className="font-semibold text-slate-700">{Number(rating).toFixed(1)}</span><span className="text-slate-400">({reviews} reviews)</span></div>;
}

export default function ProductCard({ product, onOpenDetails, onAddToCart, onAddToFavorites, showActions = true }: ProductCardProps) {
  return <article className="group flex min-h-[218px] overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#111a29] shadow-[0_10px_28px_rgba(0,0,0,0.15)] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/25 hover:shadow-[0_18px_40px_rgba(0,0,0,0.24)]">
    <div className="relative m-2 w-[38%] shrink-0 overflow-hidden rounded-[1rem] bg-[#e9edf2] sm:m-2.5 sm:w-[40%]">
      <img src={product.image} alt={product.name} loading="lazy" className="h-full min-h-[202px] w-full object-cover transition duration-500 group-hover:scale-[1.045]" />
      {product.featured && <span className="absolute bottom-2 left-2 rounded-md bg-slate-950/85 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur sm:bottom-3 sm:left-3">EDITOR’S PICK</span>}
      {showActions && onAddToFavorites && <button type="button" aria-label={`Add ${product.name} to favorites`} onClick={() => onAddToFavorites(product)} className="absolute right-2 top-2 z-30 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-slate-600 shadow-sm transition hover:scale-105 hover:text-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-300 sm:right-3 sm:top-3 sm:h-9 sm:w-9"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-[18px] w-[18px]"><path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg></button>}
    </div>
    {onOpenDetails && <button type="button" aria-label={`View details for ${product.name}`} onClick={() => onOpenDetails(product)} className="absolute inset-0 z-10 cursor-pointer rounded-[1.35rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300" />}
    <div className="pointer-events-none relative z-20 flex min-w-0 flex-1 flex-col justify-center py-4 pl-1 pr-3 sm:py-5 sm:pl-2 sm:pr-5">
      <div className="flex items-center gap-2"><span className="text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-300 sm:text-[10px]">{product.brand || 'GADGET GALAXY'}</span><span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? 'bg-emerald-400' : 'bg-rose-400'}`} /><span className="text-[9px] text-slate-400 sm:text-[10px]">{product.inStock ? 'In stock' : 'Sold out'}</span></div>
      <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-5 text-white sm:text-lg sm:leading-6">{product.name}</h3>
      {product.description && <p className="mt-1.5 line-clamp-2 text-[11px] leading-4 text-slate-400 sm:text-xs sm:leading-5">{product.description}</p>}
      <div className="mt-2.5"><StarRating rating={product.rating} reviews={product.reviews} /></div>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-3 pt-4"><p className="text-xl font-bold tracking-tight text-white sm:text-2xl">${Number(product.price).toFixed(2)}</p>
        {showActions && onAddToCart && <button type="button" disabled={!product.inStock} onClick={() => onAddToCart(product)} className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-cyan-300 px-3 py-2 text-[10px] font-bold text-slate-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#111a29] disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 sm:px-3.5 sm:text-xs">{product.inStock ? 'Add to bag' : 'Unavailable'}{product.inStock && <span aria-hidden="true">↗</span>}</button>}
      </div>
    </div>
  </article>;
}
