import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useManagement } from '../../hooks/useManagement';
import { useNotifications } from '../../hooks/useNotifications';
import type { ManagedProduct } from '../../store/api/management-api';
import DashboardOverview from './components/DashboardOverview';
import ManagementShell from './components/ManagementShell';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import OrderList from './components/OrderList';
import CategoryPanel from './components/CategoryPanel';
import ManagerForm from './components/ManagerForm';

type Section = 'overview' | 'products' | 'orders' | 'categories' | 'team';
const sectionTitles: Record<Section, string> = { overview: 'Overview', products: 'Products', orders: 'Orders', categories: 'Brands', team: 'Team access' };

export default function ManagementPage() {
  const params = useParams();
  const section = params['*']?.split('/')[0];
  const { user, status: authStatus, logout } = useAuth();
  const data = useManagement(Boolean(user && user.role !== 'customer'));
  const notices = useNotifications();
  const [editing, setEditing] = useState<ManagedProduct | undefined>();
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!user && authStatus !== 'anonymous') return <main className="grid min-h-screen place-items-center bg-[#080d18] text-sm text-slate-300"><p role="status" className="flex items-center gap-3"><span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-200/20 border-t-cyan-200" />Restoring your secure session…</p></main>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'customer') return <main className="grid min-h-screen place-items-center bg-[#080d18] px-5 text-center text-white"><section><p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Staff access required</p><h1 className="mt-3 text-2xl font-bold">This is a staff workspace</h1><p className="mt-2 text-sm text-slate-400">Your customer account can still shop and view your bag.</p><Link to="/shop" className="mt-5 inline-flex rounded-xl bg-cyan-300 px-4 py-2.5 text-sm font-bold text-slate-950">Return to storefront</Link></section></main>;
  if (!section) return <Navigate to="/manage/overview" replace />;

  const isSection = (value: string): value is Section => ['overview', 'products', 'orders', 'categories', 'team'].includes(value);
  if (!isSection(section) || (section === 'team' && user.role !== 'admin')) return <Navigate to="/manage/overview" replace />;
  const items: Array<{ id: Section; label: string; path: string }> = [
    { id: 'overview', label: 'Overview', path: '/manage/overview' },
    { id: 'products', label: 'Products', path: '/manage/products' },
    { id: 'orders', label: 'Orders', path: '/manage/orders' },
    { id: 'categories', label: 'Brands', path: '/manage/categories' },
    ...(user.role === 'admin' ? [{ id: 'team' as const, label: 'Team access', path: '/manage/team' }] : []),
  ];
  const run = async (task: () => Promise<unknown>, message: string) => { setBusy(true); try { await task(); notices.success(message); } catch (reason) { notices.error(typeof reason === 'string' ? reason : 'The change could not be saved.'); } finally { setBusy(false); } };
  const startSection = () => { setAdding(false); setEditing(undefined); };

  return <ManagementShell user={user} items={items} onSignOut={logout}>
    <header className="mb-7 flex flex-col gap-3 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Galaxy / Operations</p><h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{section === 'overview' ? `Welcome back, ${user.displayName.split(' ')[0]}` : sectionTitles[section]}</h1><p className="mt-2 text-sm text-slate-400">{section === 'overview' ? 'Here’s what is happening across your store.' : `Manage your store ${section === 'team' ? 'access' : section} in one place.`}</p></div><span className="w-fit rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">{user.role} account</span></header>
    {data.status === 'loading' && <div role="status" className="grid min-h-64 place-items-center rounded-2xl border border-white/[0.07] bg-[#0d1524] text-sm text-slate-400"><span className="flex items-center gap-3"><span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-200/20 border-t-cyan-200" />Loading your workspace…</span></div>}
    {data.status === 'failed' && <div role="alert" className="rounded-2xl border border-rose-300/20 bg-rose-300/[0.05] p-5 text-sm text-rose-100"><p>{data.error}</p><button type="button" onClick={() => void data.refresh()} className="mt-3 rounded-lg border border-rose-200/20 px-3 py-2 font-semibold hover:bg-rose-200/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200">Try again</button></div>}
    {data.status === 'ready' && <>
      {section === 'overview' && <DashboardOverview products={data.products} orders={data.orders} categories={data.categories} />}
      {section === 'products' && <section className="space-y-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-bold">Product catalog</h2><p className="mt-1 text-sm text-slate-500">Manage products currently available on the storefront.</p></div>{!adding && !editing && <button type="button" onClick={() => setAdding(true)} className="rounded-xl bg-cyan-300 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Add product</button>}</div>{(adding || editing) ? <ProductForm categories={data.categories} product={editing} busy={busy} onCancel={() => { setAdding(false); setEditing(undefined); }} onSave={(input, id) => run(async () => { await data.saveProduct(input, id); setAdding(false); setEditing(undefined); }, id ? 'Product updated.' : 'Product published.')} /> : <ProductList products={data.products} onEdit={(product) => setEditing(product)} onDelete={(id) => { if (window.confirm('Delete this product from the catalog?')) void run(() => data.deleteProduct(id), 'Product deleted.'); }} />}</section>}
      {section === 'orders' && <section className="space-y-5"><div><h2 className="text-lg font-bold">Customer orders <span className="ml-1 text-sm font-normal text-slate-500">{data.orders.length}</span></h2><p className="mt-1 text-sm text-slate-500">Review delivery details and move orders through fulfillment.</p></div><OrderList orders={data.orders} onUpdate={(id, status) => run(() => data.updateOrder(id, status), `Order #${id} updated.`)} /></section>}
      {section === 'categories' && <CategoryPanel categories={data.categories} onAdd={(name, description) => run(() => data.addCategory(name, description), 'Category added.')} onRemove={(id) => run(() => data.removeCategory(id), 'Category removed.')} />}
      {section === 'team' && user.role === 'admin' && <ManagerForm onCreate={async (name, email) => { const invite = await data.inviteManager(name, email); notices.success('Manager invitation created.'); return invite; }} />}
    </>}
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5 text-xs text-slate-600"><span>Gadget Galaxy Operations</span><button type="button" onClick={() => { startSection(); void data.refresh(); }} className="rounded-md text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">Refresh workspace</button></footer>
  </ManagementShell>;
}
