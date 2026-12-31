import React, { useState } from 'react';
import type { ShippingAddress } from '../../../store/api/orders-api';
export default function CheckoutForm({ initialName, initialEmail, busy, onSubmit, onCancel }: { initialName: string; initialEmail: string; busy: boolean; onSubmit: (address: ShippingAddress) => Promise<void>; onCancel: () => void }) {
  const [form, setForm] = useState<ShippingAddress>({ name: initialName, email: initialEmail, address: '', city: '', postalCode: '', country: '' });
  const change = (key: keyof ShippingAddress, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const field = 'mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';
  return <form onSubmit={(event) => { event.preventDefault(); void onSubmit(form); }} className="mt-5 space-y-3 border-t border-white/10 pt-4"><h3 className="font-semibold">Delivery details</h3><p className="text-xs leading-5 text-amber-200/80">This submits an unpaid order request. Online payment is not connected yet.</p>
    {([['name', 'Full name'], ['email', 'Email'], ['address', 'Street address'], ['city', 'City'], ['postalCode', 'Postal code'], ['country', 'Country']] as const).map(([key, label]) => <label key={key} className="block text-xs text-slate-300">{label}<input required type={key === 'email' ? 'email' : 'text'} value={form[key]} onChange={(event) => change(key, event.target.value)} className={field} /></label>)}
    <button disabled={busy} className="w-full rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 disabled:opacity-60">{busy ? 'Submitting…' : 'Submit order request'}</button><button type="button" onClick={onCancel} className="w-full rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300">Cancel</button>
  </form>;
}
