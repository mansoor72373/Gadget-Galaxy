import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import TextField from '../../components/common/form/TextField';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import AuthLayout from './components/AuthLayout';
export default function AcceptManagerInvite() {
  const [params] = useSearchParams(); const token = params.get('token') || ''; const auth = useAuth(); const navigate = useNavigate(); const notices = useNotifications();
  const [password, setPassword] = useState(''); const [busy, setBusy] = useState(false);
  if (auth.user) return <Navigate to={auth.user.role === 'customer' ? '/shop' : '/manage'} replace />;
  const submit = async (event: React.FormEvent) => { event.preventDefault(); setBusy(true); try { await auth.acceptManagerInvite(token, password); notices.success('Invitation accepted. Welcome to the team.'); navigate('/manage'); } catch (reason) { notices.error(typeof reason === 'string' ? reason : 'Could not accept this invitation.'); } finally { setBusy(false); } };
  return <AuthLayout mode="staff" eyebrow="Manager invitation" title="Set your password" description="Choose a password to activate your manager account." footer={<p className="text-sm text-slate-400">Already activated? <Link to="/login" className="font-semibold text-cyan-300">Sign in</Link></p>}>
    {!token ? <p role="alert" className="rounded-xl border border-rose-300/20 bg-rose-300/[0.06] p-4 text-sm text-rose-200">This invitation link is missing its secure token. Ask your admin to send a fresh invite.</p> : <form onSubmit={submit} className="space-y-4"><TextField id="invite-password" label="Create password" type="password" autoComplete="new-password" placeholder="At least 10 characters" value={password} onChange={setPassword} required minLength={10} allowReveal /><p className="text-xs leading-5 text-slate-500">Invitation links can only be used once and expire after seven days.</p><button type="submit" disabled={busy} className="h-12 w-full rounded-xl bg-cyan-300 px-5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 disabled:opacity-60">{busy ? 'Activating account…' : 'Accept invitation'}</button></form>}
  </AuthLayout>;
}
