import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import TextField from '../../components/common/form/TextField';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import AuthLayout from './components/AuthLayout';

export default function Login() {
  const auth = useAuth(); const navigate = useNavigate(); const location = useLocation(); const { success, error } = useNotifications();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [busy, setBusy] = useState(false);
  const destination = (location.state as { from?: string } | null)?.from;
  if (auth.user) return <Navigate to={auth.user.role === 'customer' ? destination || '/account' : '/manage'} replace />;
  const submit = async (event: React.FormEvent) => { event.preventDefault(); setBusy(true); try { const user = await auth.login(email, password); success(`Welcome back, ${user.displayName}.`); navigate(user.role === 'customer' ? destination || '/account' : '/manage'); } catch (reason) { error(typeof reason === 'string' ? reason : 'Could not sign in.'); } finally { setBusy(false); } };
  return <AuthLayout eyebrow="Welcome back" title="Sign in" description="Sign in to access your saved devices and account." footer={<><p className="text-sm text-slate-400">New to Gadget Galaxy? <Link to="/signup" className="font-semibold text-cyan-300 hover:text-cyan-200">Create an account</Link></p><p className="mt-3 text-xs leading-5 text-slate-500">Staff members sign in with the email on their admin setup or invitation. <Link to="/shop" className="font-medium text-slate-300 underline decoration-white/20 underline-offset-4">Continue as a guest</Link></p></>}>
    <form onSubmit={submit} className="space-y-5"><TextField id="login-email" label="Email address" type="email" autoComplete="username" placeholder="you@example.com" value={email} onChange={setEmail} required /><TextField id="login-password" label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={setPassword} required allowReveal /><button type="submit" disabled={busy} className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-wait disabled:opacity-60">{busy ? <><span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />Signing in…</> : 'Sign in to your account'}</button></form>
  </AuthLayout>;
}
