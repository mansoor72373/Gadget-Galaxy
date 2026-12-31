import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './useAppRedux';
import { acceptManagerInvite, login, logout, register, restoreSession } from '../store/thunks/auth-thunks';
export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, status } = useAppSelector((state) => state.auth);
  useEffect(() => { if (status === 'idle') void dispatch(restoreSession()); }, [dispatch, status]);
  return { user, status, login: async (email: string, password: string) => (await dispatch(login({ email, password })).unwrap()).user, register: (displayName: string, email: string, password: string) => dispatch(register({ displayName, email, password })).unwrap().then((session) => session.user), acceptManagerInvite: (token: string, password: string) => dispatch(acceptManagerInvite({ token, password })).unwrap().then((session) => session.user), logout: () => dispatch(logout() as never) };
}
