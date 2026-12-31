import { createAsyncThunk } from '@reduxjs/toolkit';
import { setAccessToken } from '../../services/http/api-client';
import { getApiErrorMessage } from '../../utils/api-error';
import { authApi, AuthSession, SessionUser } from '../api/auth-api';

interface AuthThunkState { auth: { status: 'idle' | 'checking' | 'authenticated' | 'anonymous' } }
export const restoreSession = createAsyncThunk<SessionUser | null, void, { state: AuthThunkState; rejectValue: string }>(
  'auth/restoreSession', async (_, { rejectWithValue }) => {
    try { setAccessToken(null); return await authApi.currentSession(); }
    catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
  }, { condition: (_, { getState }) => getState().auth.status === 'idle' },
);
export const login = createAsyncThunk<AuthSession, { email: string; password: string }, { rejectValue: string }>(
  'auth/login', async (input, { rejectWithValue }) => {
    try { const session = await authApi.login(input.email, input.password); setAccessToken(session.accessToken); return session; }
    catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
  },
);
export const register = createAsyncThunk<AuthSession, { displayName: string; email: string; password: string }, { rejectValue: string }>(
  'auth/register', async (input, { rejectWithValue }) => {
    try { const session = await authApi.register(input.displayName, input.email, input.password); setAccessToken(session.accessToken); return session; }
    catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
  },
);
export const acceptManagerInvite = createAsyncThunk<AuthSession, { token: string; password: string }, { rejectValue: string }>(
  'auth/acceptManagerInvite', async (input, { rejectWithValue }) => {
    try { const session = await authApi.acceptManagerInvite(input.token, input.password); setAccessToken(session.accessToken); return session; }
    catch (error) { return rejectWithValue(getApiErrorMessage(error)); }
  },
);
export const logout = createAsyncThunk('auth/logout', async () => {
  try { await authApi.logout(); } finally { setAccessToken(null); }
});
