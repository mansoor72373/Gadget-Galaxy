import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import TextField from '../../components/common/form/TextField';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import AuthLayout from './components/AuthLayout';

export default function Signup() {
  const auth = useAuth(); const navigate = useNavigate(); const { success, error } = useNotifications();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [busy, setBusy] = useState(false);
  if (auth.user) return <Navigate to={auth.user.role === 'customer' ? '/account' : '/manage'} replace />;
  const submit = async (event: React.FormEvent) => { event.preventDefault(); setBusy(true); try { await auth.register(name, email, password); success('Your account is ready.'); navigate('/account'); } catch (reason) { error(typeof reason === 'string' ? reason : 'Could not create your account.'); } finally { setBusy(false); } };
  return <AuthLayout eyebrow="A better way to find your next" title="Create your account" description="Save your favorites and keep your shopping details in one place." footer={<p className="text-sm text-slate-400">Already have an account? <Link to="/login" className="font-semibold text-cyan-300 hover:text-cyan-200">Sign in</Link></p>}>
    <form onSubmit={submit} className="space-y-4"><TextField id="signup-name" label="Full name" autoComplete="name" placeholder="Alex Morgan" value={name} onChange={setName} required minLength={2} /><TextField id="signup-email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={setEmail} required /><TextField id="signup-password" label="Password" type="password" autoComplete="new-password" placeholder="At least 10 characters" value={password} onChange={setPassword} required minLength={10} allowReveal /><p className="-mt-1 text-xs text-slate-500">Use at least 10 characters. Your password is stored as a secure hash.</p><button type="submit" disabled={busy} className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-wait disabled:opacity-60">{busy ? <><span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />Creating account…</> : 'Create account'}</button></form>
  </AuthLayout>;
}
