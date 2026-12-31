import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';

const links = [
  { heading: 'Explore', items: [['Shop all', '/shop'], ['Featured', '/shops/featured'], ['Apple', '/shops/apple'], ['Samsung', '/shops/samsung']] },
  { heading: 'Your account', items: [['Sign in', '/login'], ['Favorites', '/favorites'], ['Your bag', '/cart'], ['Create account', '/signup']] },
];

export function Footer() {
  return <footer className="border-t border-white/[0.07] bg-[#060a12] text-slate-400">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8 lg:py-16">
      <div className="max-w-sm"><Link to="/" aria-label="Gadget Galaxy home" className="inline-flex"><BrandLogo size="sm" showName /></Link><p className="mt-4 text-sm leading-6 text-slate-500">A brighter corner of the internet for the tech you use every day. Thoughtfully picked, made to fit your life.</p><p className="mt-5 flex items-center gap-2 text-xs text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-400" />Here for your next great find.</p></div>
      {links.map((group) => <div key={group.heading}><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">{group.heading}</h2><ul className="mt-4 space-y-3">{group.items.map(([label, path]) => <li key={path}><Link to={path} className="text-sm text-slate-500 transition hover:text-cyan-200">{label}</Link></li>)}</ul></div>)}
    </div>
    <div className="border-t border-white/[0.06]"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><p>© {new Date().getFullYear()} Gadget Galaxy. Made for the curious.</p><p>Good tech. Better choices.</p></div></div>
  </footer>;
}
