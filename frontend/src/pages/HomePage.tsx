import React from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/common/product-grid/ProductGrid';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useFavorites } from '../hooks/useFavorites';

const Arrow = () => <span aria-hidden="true">↗</span>;

function TrustStrip() {
  const items = [
    { icon: '✦', title: 'Curated tech', text: 'Only gear worth your setup' },
    { icon: '↗', title: 'Order updates', text: 'Follow fulfillment from your account' },
    { icon: '◇', title: 'Live availability', text: 'See stock before adding to your bag' },
    { icon: '◎', title: 'Saved favorites', text: 'Keep your shortlist close by' },
  ];
  return <section aria-label="Shopping benefits" className="border-y border-white/[0.07] bg-slate-900/50">
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4 lg:px-8">{items.map((item) => <div key={item.title} className="flex items-center gap-3 py-5 lg:py-6"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-lg text-cyan-300">{item.icon}</span><div><p className="text-sm font-semibold text-white">{item.title}</p><p className="mt-0.5 text-xs text-slate-500">{item.text}</p></div></div>)}</div>
  </section>;
}

function BrandShowcase() {
  const brands = [
    { name: 'Apple', label: 'Think different.', path: '/shops/apple', icon: '◉', tone: 'from-neutral-700/70 to-neutral-950', accent: 'text-white' },
    { name: 'Samsung', label: 'Open possibilities.', path: '/shops/samsung', icon: 'S', tone: 'from-blue-950 to-slate-950', accent: 'text-blue-300' },
    { name: 'All devices', label: 'Find your next favorite.', path: '/shop', icon: '✳', tone: 'from-cyan-950 to-slate-950', accent: 'text-cyan-300' },
  ];
  return <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
    <div className="mb-7 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">Shop your way</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Find your kind of tech</h2></div><Link to="/shop" className="hidden text-sm font-semibold text-slate-300 transition hover:text-cyan-300 sm:inline-flex sm:items-center sm:gap-2">Explore all <Arrow /></Link></div>
    <div className="grid gap-4 md:grid-cols-3">{brands.map((brand, index) => <Link key={brand.name} to={brand.path} className={`group relative min-h-48 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br ${brand.tone} p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-cyan-950/30 sm:min-h-56 sm:p-8`}>
      <span className={`absolute -right-2 -top-10 select-none text-[11rem] font-black leading-none opacity-[0.07] transition duration-500 group-hover:scale-110 group-hover:opacity-[0.12] ${brand.accent}`}>{brand.icon}</span>
      <div className="relative flex h-full flex-col justify-between"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">0{index + 1} / collection</span><div><h3 className={`text-2xl font-bold ${brand.accent}`}>{brand.name}</h3><p className="mt-1 text-sm text-slate-400">{brand.label}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">Explore collection <Arrow /></span></div></div>
    </Link>)}</div>
  </section>;
}

function NewsletterBand() {
  return <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"><div className="relative overflow-hidden rounded-[2rem] border border-cyan-200/15 bg-gradient-to-br from-cyan-300 via-cyan-400 to-blue-500 px-6 py-10 text-slate-950 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14 lg:py-12">
    <div aria-hidden="true" className="absolute -right-10 -top-32 h-80 w-80 rounded-full border-[1px] border-white/30 sm:right-20" /><div aria-hidden="true" className="absolute -right-2 -top-24 h-64 w-64 rounded-full border-[1px] border-white/30 sm:right-28" />
    <div className="relative"><p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-800/70">Not sure where to start?</p><h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">Start with the standouts.</h2><p className="mt-2 text-sm text-slate-800/75">Browse the highest-rated picks and compare the details.</p></div>
    <Link to="/shops/featured" className="relative mt-7 inline-flex h-12 items-center gap-3 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 lg:mt-0">Explore featured devices <Arrow /></Link>
  </div></section>;
}

export default function HomePage() {
  const { products, isLoading, status, refetch } = useProducts({ minRating: 4.5 });
  const { products: catalog, isLoading: catalogLoading } = useProducts({});
  const { saveToCart } = useCart();
  const { saveToFavorites } = useFavorites();
  return <main className="min-h-screen bg-[#080d18] text-white">
    <section className="relative isolate overflow-hidden border-b border-white/[0.06]">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_42%,rgba(24,150,206,0.19),transparent_32%),radial-gradient(ellipse_at_10%_30%,rgba(36,72,145,0.15),transparent_34%)]" />
      <div aria-hidden="true" className="absolute -right-28 top-10 -z-10 h-[32rem] w-[32rem] rounded-full border border-cyan-200/[0.08] sm:right-4 lg:right-[10%]" /><div aria-hidden="true" className="absolute -right-12 top-24 -z-10 h-[24rem] w-[24rem] rounded-full border border-cyan-200/[0.1] sm:right-20 lg:right-[15%]" />
      <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.05fr_0.95fr] lg:min-h-[650px] lg:px-8 lg:py-20">
        <div className="relative z-10 max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/[0.07] px-3 py-1.5 text-xs font-semibold text-cyan-200"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]" />Good tech. Better choices.</span>
          <h1 className="mt-6 text-5xl font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">Your next<br /><span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">favorite thing.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-400 sm:text-lg">Meet the devices that make everyday feel a little more extraordinary. Carefully picked, fairly priced, ready when you are.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><Link to="/shop" className="inline-flex h-12 items-center gap-3 rounded-full bg-cyan-300 px-6 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/15 transition hover:-translate-y-0.5 hover:bg-cyan-200">Explore the shop <Arrow /></Link><Link to="/shops/featured" className="inline-flex h-12 items-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.04]">See what’s trending</Link></div>
          <div className="mt-10 flex items-center gap-3"><div className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#080d18] bg-indigo-300 text-[10px] font-bold text-indigo-950">A</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#080d18] bg-rose-300 text-[10px] font-bold text-rose-950">M</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#080d18] bg-amber-200 text-[10px] font-bold text-amber-950">S</span></div><p className="text-xs text-slate-400"><span className="font-semibold text-white">Thoughtfully selected</span><br />devices you’ll love to use</p></div>
        </div>
        <div className="relative mx-auto flex w-full max-w-lg items-center justify-center md:ml-auto md:mr-0">
          <div aria-hidden="true" className="absolute h-[75%] w-[75%] rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative w-full max-w-[440px] rotate-[-4deg] rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/15 to-white/[0.025] p-2 shadow-2xl shadow-cyan-950/50 backdrop-blur-sm transition duration-500 hover:rotate-0">
            <div className="overflow-hidden rounded-[1.55rem] border border-white/10 bg-gradient-to-br from-[#131e31] via-[#0b1323] to-[#101d32] p-5 sm:p-7">
              <div className="flex items-center justify-between"><span className="rounded-full bg-white/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100">Editor’s pick</span><span className="text-sm tracking-widest text-amber-300">★★★★★</span></div>
              <div className="relative mx-auto mt-7 grid aspect-[1.1/0.9] place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_55%,rgba(55,179,229,0.18),transparent_55%)]">
                <div className="absolute h-40 w-40 rounded-full border border-cyan-100/10 sm:h-52 sm:w-52" /><div className="absolute h-32 w-32 rounded-full border border-cyan-100/10 sm:h-44 sm:w-44" />
                <div className="relative h-[82%] w-[43%] rotate-[8deg] rounded-[2rem] border-[5px] border-slate-500/80 bg-gradient-to-br from-slate-800 via-slate-950 to-black p-2 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"><div className="relative h-full overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-700"><div className="absolute -left-1/3 top-1/4 h-2/3 w-2/3 rounded-full bg-white/30 blur-2xl" /><div className="absolute bottom-5 right-3 h-20 w-20 rounded-full bg-blue-900/50 blur-xl" /><div className="absolute left-1/2 top-2 h-3 w-14 -translate-x-1/2 rounded-full bg-black/80" /></div><div className="absolute left-3 top-3 flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-black/35"><span className="h-2.5 w-2.5 rounded-full border border-white/50 bg-slate-900" /><span className="h-2.5 w-2.5 rounded-full border border-white/50 bg-slate-900" /></div></div>
              </div>
              <div className="mt-5 flex items-end justify-between gap-4"><div><p className="text-xs text-slate-400">Made to move with you</p><h2 className="mt-1 text-xl font-bold">Tech, thoughtfully picked.</h2></div><span className="rounded-full border border-white/10 bg-white/[0.05] p-3 text-cyan-200"><Arrow /></span></div>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-2 rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Everyday upgrade</p><p className="mt-1 text-sm font-semibold text-white">A little more capable. ✨</p></div>
        </div>
      </div>
    </section>

    <TrustStrip />
    <BrandShowcase />
    <section className="border-y border-white/[0.06] bg-slate-900/35"><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">The current favorites</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">A good place to start.</h2><p className="mt-2 text-sm text-slate-400">A few standouts our team can’t stop talking about.</p></div><Link to="/shops/featured" className="hidden rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200 sm:inline-flex">View all picks <span className="ml-2">↗</span></Link></div>
      {isLoading && products.length === 0 ? <div role="status" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((item) => <div key={item} className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.035]" />)}</div> : status === 'failed' && products.length === 0 ? <div role="alert" className="rounded-2xl border border-rose-300/20 bg-rose-300/[0.06] p-6 text-sm text-rose-100"><p>We couldn’t load the featured products. Please try again.</p><button type="button" onClick={() => void refetch()} className="mt-4 rounded-lg border border-rose-200/30 px-4 py-2 font-semibold hover:bg-rose-200/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200">Try again</button></div> : <ProductGrid products={products.slice(0, 4)} emptyMessage="New favorites are on the way. Check back soon." onAddToCart={saveToCart} onAddToFavorites={saveToFavorites} />}
    </div></section>
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">More to explore</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">The whole collection.</h2><p className="mt-2 text-sm text-slate-400">Browse current devices, compare the details, and save the ones you like.</p></div><Link to="/shop" className="hidden rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200 sm:inline-flex">Shop all <span className="ml-2">↗</span></Link></div>
      {catalogLoading && catalog.length === 0 ? <div role="status" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((item) => <div key={item} className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.035]" />)}</div> : <ProductGrid products={catalog.slice(0, 4)} emptyMessage="The collection is being updated. Check back shortly." onAddToCart={saveToCart} onAddToFavorites={saveToFavorites} />}
      <Link to="/shop" className="mt-5 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200 sm:hidden">Shop all devices <Arrow /></Link>
    </section>
    <NewsletterBand />
  </main>;
}
