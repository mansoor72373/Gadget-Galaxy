import { createSlice } from '@reduxjs/toolkit';
import type { SessionUser } from '../api/auth-api';
import { acceptManagerInvite, login, logout, register, restoreSession } from '../thunks/auth-thunks';
export interface AuthState { user: SessionUser | null; accessToken: string | null; status: 'idle' | 'checking' | 'authenticated' | 'anonymous' }
const initialState: AuthState = { user: null, accessToken: null, status: 'idle' };
const authSlice = createSlice({ name: 'auth', initialState, reducers: {}, extraReducers: (builder) => builder
  .addCase(restoreSession.pending, (state) => { state.status = 'checking'; })
  .addCase(restoreSession.fulfilled, (state, action) => { if (state.status === 'checking') { state.user = action.payload; state.accessToken = null; state.status = action.payload ? 'authenticated' : 'anonymous'; } })
  .addCase(restoreSession.rejected, (state) => { if (state.status === 'checking') { state.user = null; state.accessToken = null; state.status = 'anonymous'; } })
  .addCase(login.fulfilled, (state, action) => { state.user = action.payload.user; state.accessToken = action.payload.accessToken; state.status = 'authenticated'; })
  .addCase(register.fulfilled, (state, action) => { state.user = action.payload.user; state.accessToken = action.payload.accessToken; state.status = 'authenticated'; })
  .addCase(acceptManagerInvite.fulfilled, (state, action) => { state.user = action.payload.user; state.accessToken = action.payload.accessToken; state.status = 'authenticated'; })
  .addCase(logout.fulfilled, () => ({ user: null, accessToken: null, status: 'anonymous' }))
  .addCase(logout.rejected, () => ({ user: null, accessToken: null, status: 'anonymous' })) });
export default authSlice.reducer;
