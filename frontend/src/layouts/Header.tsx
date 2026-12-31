import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useFavorites } from '../hooks/useFavorites';
import BrandLogo from '../components/common/BrandLogo';

const navClass = ({ isActive }: { isActive: boolean }) => `relative px-1 py-3 text-[13px] font-semibold transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:transition ${isActive ? 'text-white after:bg-cyan-300' : 'text-slate-400 after:scale-x-0 after:bg-cyan-300 hover:text-white hover:after:scale-x-100'}`;

function SearchBox({ mobile = false, onSubmit }: { mobile?: boolean; onSubmit: (query: string) => void }) {
  const [query, setQuery] = useState('');
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit(query.trim()); };
  return <form role="search" onSubmit={submit} className={`relative ${mobile ? 'w-full' : 'w-full max-w-xl'}`}>
    <label className="sr-only" htmlFor={mobile ? 'mobile-store-search' : 'store-search'}>Search products</label>
    <input id={mobile ? 'mobile-store-search' : 'store-search'} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search phones, brands, and more" className="h-11 w-full rounded-full border border-white/[0.09] bg-white/[0.045] py-2 pl-4 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 hover:border-white/15 focus:border-cyan-300/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-cyan-300/10" />
    <button type="submit" aria-label="Search store" className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full text-slate-400 transition hover:bg-cyan-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[18px] w-[18px]"><circle cx="10.8" cy="10.8" r="6.8"/><path strokeLinecap="round" d="m16 16 4.3 4.3"/></svg></button>
  </form>;
}

export default function Header() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  useEffect(() => { setMenuOpen(false); setProfileOpen(false); }, [location.pathname]);
  useEffect(() => {
    const closeOutside = (event: MouseEvent) => { if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false); };
    const closeEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setProfileOpen(false); setMenuOpen(false); } };
    document.addEventListener('mousedown', closeOutside);
    document.addEventListener('keydown', closeEscape);
    return () => { document.removeEventListener('mousedown', closeOutside); document.removeEventListener('keydown', closeEscape); };
  }, []);
  const search = (query: string) => navigate(query ? `/shop?search=${encodeURIComponent(query)}` : '/shop');
  const accountPath = user?.role === 'customer' ? '/account' : '/manage';

  return <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080d18]/95 text-white shadow-[0_8px_30px_rgba(0,0,0,.2)] backdrop-blur-xl">
    <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-[76px] lg:gap-7 lg:px-8">
      <NavLink to="/" aria-label="Gadget Galaxy home" className="shrink-0"><BrandLogo size="md" showName compactOnMobile /></NavLink>
      <div className="hidden min-w-0 flex-1 justify-center md:flex"><SearchBox onSubmit={search} /></div>
      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
        <NavLink to="/favorites" aria-label={`Favorites, ${favorites.length} saved`} title="Favorites" className="relative grid h-10 w-10 place-items-center rounded-full text-slate-300 transition hover:bg-white/[0.07] hover:text-pink-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>{favorites.length > 0 && <span className="absolute right-0 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-pink-300 px-1 text-[9px] font-bold text-slate-950">{favorites.length}</span>}</NavLink>
        <NavLink to="/cart" aria-label={`Shopping bag, ${cartCount} items`} title="Shopping bag" className="relative grid h-10 w-10 place-items-center rounded-full text-slate-300 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.2 11.2A2 2 0 0 0 9.2 17h8.9a2 2 0 0 0 2-1.6L21 9H6M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>{cartCount > 0 && <span className="absolute right-0 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-cyan-300 px-1 text-[9px] font-bold text-slate-950">{cartCount}</span>}</NavLink>
        {user ? <div ref={profileRef} className="relative hidden sm:block" onMouseEnter={() => setProfileOpen(true)} onMouseLeave={() => setProfileOpen(false)}><button type="button" aria-label="Open profile menu" aria-haspopup="menu" aria-expanded={profileOpen} onClick={() => setProfileOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-full border border-cyan-200/25 bg-gradient-to-br from-cyan-300/20 to-blue-500/20 text-cyan-100 transition hover:border-cyan-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><circle cx="12" cy="8" r="3.5"/><path strokeLinecap="round" d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg></button>{profileOpen && <div className="absolute right-0 top-full z-50 w-64 pt-2"><div role="menu" className="rounded-2xl border border-white/10 bg-[#111a29] p-2 shadow-2xl shadow-black/40"><div className="border-b border-white/[0.08] px-3 py-3"><p className="truncate text-sm font-semibold">{user.displayName}</p><p className="mt-1 truncate text-xs text-slate-400">{user.email}</p></div><NavLink role="menuitem" to={accountPath} onClick={() => setProfileOpen(false)} className="mt-1 block rounded-xl px-3 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]">{user.role === 'customer' ? 'My account' : 'Workspace'}</NavLink>{user.role === 'customer' && <><NavLink role="menuitem" to="/favorites" onClick={() => setProfileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]">Saved favorites <span className="float-right text-slate-500">{favorites.length}</span></NavLink><NavLink role="menuitem" to="/cart" onClick={() => setProfileOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]">Shopping bag <span className="float-right text-slate-500">{cartCount}</span></NavLink></>}<button role="menuitem" type="button" onClick={() => { setProfileOpen(false); logout(); }} className="mt-1 w-full rounded-xl border-t border-white/[0.08] px-3 py-3 text-left text-sm font-semibold text-rose-200 hover:bg-rose-300/[0.06]">Sign out</button></div></div>}</div> : <NavLink to="/login" className="hidden rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-white transition hover:border-cyan-200/40 hover:text-cyan-100 sm:inline-flex">Sign in</NavLink>}
        <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-200 transition hover:bg-white/[0.06] md:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">{menuOpen ? <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18"/> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16"/>}</svg></button>
      </div>
    </div>
    <div className="border-t border-white/[0.045] px-4 py-2.5 md:hidden"><SearchBox mobile onSubmit={search} /></div>
    <nav aria-label="Store navigation" className="hidden border-t border-white/[0.045] md:block"><div className="mx-auto flex h-11 max-w-7xl items-center gap-8 px-6 lg:px-8"><NavLink to="/shop" className={navClass}>Shop all</NavLink><NavLink to="/shops/featured" className={navClass}>Featured picks</NavLink><NavLink to="/shops/apple" className={navClass}>Apple</NavLink><NavLink to="/shops/samsung" className={navClass}>Samsung</NavLink><span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">Good tech. Better choices.</span></div></nav>
    {menuOpen && <nav aria-label="Mobile store navigation" className="border-t border-white/[0.07] bg-[#0b1220] px-4 py-3 md:hidden"><div className="mx-auto flex max-w-7xl flex-col gap-1">{[['Shop all', '/shop'], ['Featured picks', '/shops/featured'], ['Apple', '/shops/apple'], ['Samsung', '/shops/samsung'], ['Favorites', '/favorites'], ['Shopping bag', '/cart'], ...(user ? [[user.role === 'customer' ? 'My account' : 'Workspace', accountPath]] : [['Sign in', '/login']])].map(([label, path]) => <NavLink key={path} to={path} className="rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/[0.06]">{label}</NavLink>)}{user && <><div className="mx-4 my-2 border-t border-white/[0.08]"/><div className="px-4 py-1"><p className="text-sm font-semibold">{user.displayName}</p><p className="mt-1 text-xs text-slate-500">{user.email}</p></div><button type="button" onClick={logout} className="rounded-xl px-4 py-3 text-left text-sm font-semibold text-rose-200 hover:bg-rose-300/[0.06]">Sign out</button></>}</div></nav>}
  </header>;
}
