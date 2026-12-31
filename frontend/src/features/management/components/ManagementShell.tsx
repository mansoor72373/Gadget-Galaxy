import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import type { SessionUser } from '../../../store/api/auth-api';
import BrandLogo from '../../../components/common/BrandLogo';
interface NavItem { id: string; label: string; path: string }
interface Props { user: SessionUser; items: NavItem[]; onSignOut: () => void; children: React.ReactNode }

function SectionIcon({ name }: { name: string }) {
  const shared = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[19px] w-[19px]" {...shared}>
    {name === 'overview' && <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>}
    {name === 'products' && <><path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" /><path d="m4.5 7.5 7.5 4 7.5-4M12 11.5V20" /></>}
    {name === 'orders' && <><path d="M7 3.5h10a2 2 0 0 1 2 2v15H5v-15a2 2 0 0 1 2-2Z" /><path d="M9 3.5v3h6v-3M8.5 11h7M8.5 15h7" /></>}
    {name === 'categories' && <><rect x="3.5" y="4" width="7" height="7" rx="1.5" /><rect x="13.5" y="4" width="7" height="7" rx="1.5" /><rect x="3.5" y="14" width="7" height="6" rx="1.5" /><rect x="13.5" y="14" width="7" height="6" rx="1.5" /></>}
    {name === 'team' && <><circle cx="9" cy="8" r="3" /><path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M16 5.5a3 3 0 0 1 0 5.8M17 14a4.5 4.5 0 0 1 3.5 4.4V20" /></>}
    {name === 'store' && <><path d="M4 10v10h16V10M3 10l2-6h14l2 6" /><path d="M3.5 10a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0M9 20v-5h6v5" /></>}
    {name === 'signout' && <><path d="M10 17l5-5-5-5M15 12H3.5" /><path d="M12 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" /></>}
  </svg>;
}

function NavLinks({ items, mobile = false }: { items: NavItem[]; mobile?: boolean }) {
  return <nav aria-label="Management sections" className={mobile ? 'flex gap-2 overflow-x-auto pb-1' : 'grid gap-1.5'}>{items.map((item) => <NavLink key={item.id} to={item.path} className={({ isActive }) => `group flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${mobile ? 'whitespace-nowrap' : ''} ${isActive ? 'bg-[#142438] text-white shadow-[inset_2px_0_0_#67e8f9]' : 'text-slate-400 hover:bg-white/[0.045] hover:text-slate-100'}`}>{({ isActive }) => <><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition ${isActive ? 'bg-cyan-300/10 text-cyan-200' : 'bg-white/[0.035] text-slate-500 group-hover:text-slate-200'}`}><SectionIcon name={item.id} /></span><span>{item.label}</span></>}</NavLink>)}</nav>;
}

export default function ManagementShell({ user, items, onSignOut, children }: Props) {
  return <div className="min-h-screen bg-[#080d18] text-white lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
    <aside className="sticky top-0 z-40 hidden h-screen flex-col border-r border-white/[0.07] bg-[#0b1220] px-4 py-5 lg:flex">
      <Link to="/manage/overview" aria-label="Gadget Galaxy management home" className="flex items-center gap-3 rounded-xl px-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><span className="min-w-0"><BrandLogo size="md" showName wordmarkClassName="text-sm" /><span className="mt-1 block pl-[3.15rem] text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">Store operations</span></span></Link>
      <div className="mt-9"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">Workspace</p><NavLinks items={items} /></div>
      <div className="mt-auto space-y-3"><Link to="/" className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-400 transition hover:bg-white/[0.045] hover:text-white"><span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.035] text-slate-500"><SectionIcon name="store" /></span>View storefront</Link><div className="rounded-2xl border border-white/[0.07] bg-[#101a2a] p-3"><div className="flex min-w-0 items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#1c3d57] to-[#17273b] text-sm font-bold text-cyan-100">{user.displayName.slice(0, 1).toUpperCase()}</span><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-100">{user.displayName}</p><p className="mt-1 flex items-center gap-1.5 text-[10px] capitalize text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{user.role} account</p></div><button type="button" onClick={onSignOut} aria-label="Sign out" title="Sign out" className="rounded-lg p-2 text-slate-500 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><SectionIcon name="signout" /></button></div></div></div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0b1220]/95 px-4 py-3 backdrop-blur lg:hidden"><div className="flex items-center justify-between gap-3"><Link to="/manage/overview" aria-label="Gadget Galaxy management home" className="flex min-w-0"><BrandLogo size="sm" showName compactOnMobile /></Link><div className="flex min-w-0 items-center gap-2"><span className="hidden max-w-32 truncate text-xs text-slate-400 sm:inline">{user.displayName}</span><span className="rounded-full border border-cyan-300/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-cyan-200">{user.role}</span><button type="button" onClick={onSignOut} className="rounded-lg border border-white/10 px-2.5 py-2 text-xs font-semibold text-slate-300">Sign out</button></div></div><NavLinks items={items} mobile /></header>
      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 xl:px-10">{children}</div>
    </div>
  </div>;
}
