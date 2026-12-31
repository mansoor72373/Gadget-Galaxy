import React from 'react';
import { useProductDetails } from '../../../hooks/useProductDetails';
import ProductReviews from './ProductReviews';

interface ProductDetailsModalProps {
  productId: number;
  onClose: () => void;
}

export default function ProductDetailsModal({ productId, onClose }: ProductDetailsModalProps) {
  const {
    product, isLoading, error, refetch, closeButton, galleryImages,
    activeImageIndex, selectImage, showPreviousImage, showNextImage,
    saveToCart, saveToFavorites,
  } = useProductDetails(productId, onClose);

  return <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="product-detail-title" className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[1.75rem] border border-white/10 bg-[#101827] shadow-2xl shadow-black/50 sm:rounded-[1.75rem]">
      <button ref={closeButton} type="button" aria-label="Close product details" onClick={onClose} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-slate-200/80 bg-white text-xl text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-300">×</button>
      {isLoading && !product ? <div role="status" className="grid min-h-[440px] md:grid-cols-2"><div className="m-4 animate-pulse rounded-2xl bg-white/5" /><div className="flex flex-col justify-center p-8"><div className="h-3 w-24 animate-pulse rounded bg-white/10" /><div className="mt-4 h-8 w-3/4 animate-pulse rounded bg-white/10" /><div className="mt-4 h-20 rounded bg-white/10" /></div></div> : error && !product ? <div className="grid min-h-[340px] place-content-center px-6 text-center"><p className="text-sm text-rose-200">{error}</p><button type="button" onClick={() => void refetch()} className="mx-auto mt-4 rounded-xl bg-cyan-300 px-4 py-2 text-sm font-bold text-slate-950">Try again</button></div> : product ? <div><div className="grid md:grid-cols-2">
        <div className="m-3 sm:m-5">
          <div className="relative overflow-hidden rounded-[1.3rem] bg-[#e9edf2]">
            <img src={galleryImages[activeImageIndex] || product.image} alt={`${product.name}, view ${activeImageIndex + 1}`} className="h-[320px] w-full object-cover sm:h-[440px]" />
            {product.featured && <span className="absolute bottom-4 left-4 rounded-full bg-slate-950/85 px-3 py-1.5 text-[10px] font-bold tracking-wide text-white backdrop-blur">GADGET GALAXY PICK</span>}
            {galleryImages.length > 1 && <>
              <button type="button" aria-label="Previous product image" onClick={showPreviousImage} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-slate-800 shadow-lg transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" /></svg></button>
              <button type="button" aria-label="Next product image" onClick={showNextImage} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-slate-800 shadow-lg transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" /></svg></button>
              <span aria-live="polite" className="absolute bottom-3 right-3 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-semibold text-white">{activeImageIndex + 1} / {galleryImages.length}</span>
            </>}
          </div>
          {galleryImages.length > 1 && <div role="group" aria-label="Choose product image" className="mt-3 flex gap-2 overflow-x-auto pb-1">{galleryImages.map((image, index) => <button key={`${image}-${index}`} type="button" aria-label={`Show product view ${index + 1}`} aria-pressed={index === activeImageIndex} onClick={() => selectImage(index)} className={`shrink-0 overflow-hidden rounded-lg border-2 transition ${index === activeImageIndex ? 'border-cyan-300' : 'border-transparent opacity-65 hover:opacity-100'}`}><img src={image} alt="" className="h-14 w-16 object-cover" /></button>)}</div>}
        </div>
        <div className="flex flex-col justify-center px-6 pb-7 pt-3 sm:px-9 sm:py-10 md:pr-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">{product.brand}</p>
          <h2 id="product-detail-title" className="mt-2 pr-8 text-2xl font-bold leading-tight text-white sm:text-3xl">{product.name}</h2>
          <div className="mt-4 flex items-center gap-2 text-sm"><span className="tracking-wide text-amber-300" aria-label={`${product.rating} out of 5 stars`}>★★★★★</span><span className="font-semibold text-slate-200">{Number(product.rating).toFixed(1)}</span><span className="text-slate-500">({product.reviews} reviews)</span></div>
          <p className="mt-6 text-3xl font-bold tracking-tight text-white">${Number(product.price).toFixed(2)}</p>
          <p className="mt-5 text-sm leading-7 text-slate-300">{product.description || 'A thoughtfully selected device for the way you live, work, and stay connected.'}</p>
          <p className={`mt-5 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${product.inStock ? 'bg-emerald-300/10 text-emerald-200' : 'bg-rose-300/10 text-rose-200'}`}><span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? 'bg-emerald-300' : 'bg-rose-300'}`} />{product.inStock ? 'Ready to ship' : 'Currently unavailable'}</p>
          <div className="mt-7 grid gap-2 sm:grid-cols-[1fr_48px]"><button type="button" disabled={!product.inStock} onClick={saveToCart} className="h-12 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400">Add to bag</button><button type="button" onClick={saveToFavorites} aria-label="Save product to favorites" className="grid h-12 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-rose-300/30 hover:text-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-200"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg></button></div>
          <p className="mt-4 text-center text-[11px] text-slate-500">Product details and availability are provided by Gadget Galaxy.</p>
        </div>
      </div><div className="px-6 pb-7 sm:px-9"><ProductReviews productId={product.id} /></div></div> : null}
    </section>
  </div>;
}
