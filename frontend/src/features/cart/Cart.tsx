import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import ProductCard from '../../components/common/product-card/product-card';
import CheckoutForm from './components/CheckoutForm';
import { useAuth } from '../../hooks/useAuth';
import { useCheckout } from '../../hooks/useCheckout';
import { useNotifications } from '../../hooks/useNotifications';
import { useState } from 'react';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const { user } = useAuth(); const checkout = useCheckout(); const notices = useNotifications();
  const auth = useAuth();
  const [checkoutOpen, setCheckoutOpen] = useState(false); const [busy, setBusy] = useState(false); const [submittedOrder, setSubmittedOrder] = useState<number | null>(null);
  const subtotal = cartItems.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const itemCount = cartItems.reduce((count, product) => count + product.quantity, 0);
  if (!user && auth.status !== 'anonymous') return <main className="grid min-h-[65vh] place-items-center bg-[#080d18] text-sm text-slate-300"><p role="status">Loading your bag…</p></main>;
  if (!user) return <Navigate to="/login" replace state={{ from: '/cart' }} />;
  return <main className="min-h-[70vh] bg-[#080d18] px-4 py-10 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl">
    <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Your picks</p><h1 className="mb-7 mt-2 text-3xl font-bold tracking-tight">Your bag <span className="ml-2 text-base font-medium text-slate-500">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span></h1>
    {!cartItems.length ? <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#151e2f] to-[#0e1523] p-8"><p className="text-slate-300">Your bag is ready for something good.</p><Link to="/shop" className="mt-5 inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950">Continue exploring ↗</Link></div> : <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{cartItems.map((product) => <div key={product.id}><ProductCard product={product} showActions={false} /><div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#111a2a] p-3"><label className="text-xs text-slate-300">Quantity <input aria-label={`Quantity for ${product.name}`} type="number" min="1" step="1" value={product.quantity} onChange={(event) => updateQuantity(product.id, Number(event.target.value))} className="ml-2 w-16 rounded-lg border border-white/10 bg-slate-900 p-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300" /></label><button type="button" onClick={() => removeFromCart(product.id)} className="rounded-lg px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">Remove</button></div></div>)}</div>
      <aside className="sticky top-24 h-fit rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#151e2f] to-[#0e1523] p-6"><p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Summary</p><h2 className="mt-2 text-xl font-bold">Order total</h2><p className="mt-5 flex justify-between text-sm text-slate-400"><span>Subtotal</span><span className="font-semibold text-white">${subtotal.toFixed(2)}</span></p><p className="mt-3 flex justify-between text-sm text-slate-500"><span>Shipping</span><span>Calculated later</span></p><div className="my-5 border-t border-white/10" /><p className="flex justify-between font-bold"><span>Estimated total</span><span>${subtotal.toFixed(2)}</span></p>
        {submittedOrder ? <p role="status" className="mt-5 rounded-xl border border-emerald-300/20 bg-emerald-300/10 p-3 text-sm text-emerald-200">Order request #{submittedOrder} submitted. Payment is still due separately.</p> : checkoutOpen ? <CheckoutForm initialName={user.displayName} initialEmail={user.email} busy={busy} onCancel={() => setCheckoutOpen(false)} onSubmit={async (address) => { setBusy(true); try { const order = await checkout.placeOrder(cartItems.map(({ id, quantity }) => ({ productId: id, quantity })), address); setSubmittedOrder(order.id); cartItems.forEach((item) => removeFromCart(item.id)); notices.success('Order request submitted.'); } catch (reason) { notices.error(typeof reason === 'string' ? reason : 'Could not submit the order.'); } finally { setBusy(false); } }} /> : <button type="button" onClick={() => setCheckoutOpen(true)} className="mt-5 w-full rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200">Continue to delivery</button>}
      </aside>
    </div>}
  </div></main>;
}
