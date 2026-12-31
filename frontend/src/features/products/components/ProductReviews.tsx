import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { useCustomerOrders } from '../../../hooks/useCustomerOrders';
import { useNotifications } from '../../../hooks/useNotifications';
import { useProductReviews } from '../../../hooks/useProductReviews';

export default function ProductReviews({ productId }: { productId: number }) {
  const { user } = useAuth();
  const reviews = useProductReviews(productId);
  const orders = useCustomerOrders(Boolean(user?.role === 'customer'));
  const notices = useNotifications();
  const [orderId, setOrderId] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const deliveredOrders = orders.orders.filter((order) => order.status === 'delivered' && order.items.some((item) => item.productId === productId));
  const hasReviewed = reviews.items.some((review) => review.customerId === user?.id);
  const submit = async (event: React.FormEvent) => { event.preventDefault(); setBusy(true); try { await reviews.submit({ orderId: Number(orderId), rating, title: title.trim() || undefined, body: body.trim() || undefined }); notices.success('Thanks for sharing your product review.'); setTitle(''); setBody(''); } catch (reason) { notices.error(typeof reason === 'string' ? reason : 'Your review could not be saved.'); } finally { setBusy(false); } };
  return <section className="mt-8 border-t border-white/10 pt-6" aria-labelledby="reviews-heading"><div className="flex items-end justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">Customer feedback</p><h3 id="reviews-heading" className="mt-1 text-xl font-bold text-white">Reviews <span className="text-sm font-medium text-slate-500">({reviews.items.length})</span></h3></div><span aria-label="Average rating" className="text-sm font-semibold text-amber-300">{reviews.items.length ? `★ ${(reviews.items.reduce((sum, review) => sum + review.rating, 0) / reviews.items.length).toFixed(1)}` : 'Not rated yet'}</span></div>
    {user?.role === 'customer' && deliveredOrders.length > 0 && !hasReviewed && <form onSubmit={submit} className="mt-4 rounded-2xl border border-cyan-200/10 bg-cyan-200/[0.035] p-4"><h4 className="text-sm font-bold">Share your experience</h4><p className="mt-1 text-xs text-slate-400">Reviews are available after this item has been delivered.</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-xs font-semibold text-slate-300">Delivered order<select required value={orderId} onChange={(event) => setOrderId(event.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 p-2.5 text-sm text-white"><option value="">Choose an order</option>{deliveredOrders.map((order) => <option key={order.id} value={order.id}>Order #{order.id}</option>)}</select></label><label className="text-xs font-semibold text-slate-300">Your rating<select value={rating} onChange={(event) => setRating(Number(event.target.value))} className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 p-2.5 text-sm text-white">{[5, 4, 3, 2, 1].map((score) => <option key={score} value={score}>{score} out of 5 stars</option>)}</select></label><label className="text-xs font-semibold text-slate-300 sm:col-span-2">Review title (optional)<input maxLength={120} value={title} onChange={(event) => setTitle(event.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 p-2.5 text-sm text-white" /></label><label className="text-xs font-semibold text-slate-300 sm:col-span-2">Your review (optional)<textarea rows={3} maxLength={3000} value={body} onChange={(event) => setBody(event.target.value)} className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 p-2.5 text-sm text-white" /></label></div><button disabled={busy} className="mt-3 rounded-lg bg-cyan-300 px-4 py-2 text-xs font-bold text-slate-950 disabled:opacity-60">{busy ? 'Submitting…' : 'Submit review'}</button></form>}
    {!user && <p className="mt-3 text-xs text-slate-500"><Link to="/login" className="text-cyan-200 underline underline-offset-2">Sign in</Link> to review products you have received.</p>}
    {user?.role === 'customer' && hasReviewed && <p className="mt-3 rounded-xl bg-emerald-300/[0.06] p-3 text-xs text-emerald-200">You’ve reviewed this product. Thank you!</p>}
    {reviews.status === 'loading' && <p role="status" className="mt-4 text-sm text-slate-500">Loading reviews…</p>}
    {reviews.status === 'failed' && <div role="alert" className="mt-4 text-xs text-rose-200">{reviews.error} <button type="button" onClick={() => void reviews.refresh()} className="ml-1 underline">Retry</button></div>}
    {reviews.status === 'ready' && reviews.items.length === 0 && <p className="mt-4 rounded-xl border border-white/[0.06] p-4 text-sm text-slate-500">No customer reviews yet.</p>}
    <div className="mt-3 space-y-3">{reviews.items.map((review) => <article key={review.id} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold text-slate-100">{review.title || 'Customer review'}</p><p className="mt-1 text-[11px] text-slate-500">{review.customerName} · {new Date(review.createdAt).toLocaleDateString()}</p></div><span className="shrink-0 text-xs tracking-wide text-amber-300">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span></div>{review.body && <p className="mt-3 whitespace-pre-line text-xs leading-5 text-slate-400">{review.body}</p>}</article>)}</div>
  </section>;
}
