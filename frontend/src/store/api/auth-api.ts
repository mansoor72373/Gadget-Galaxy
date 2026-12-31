import axios from 'axios';
import { apiClient } from '../../services/http/api-client';
export interface SessionUser { id: number; email: string; displayName: string; role: 'customer' | 'manager' | 'admin' }
export interface AuthSession { accessToken: string; user: SessionUser }
export const authApi = {
  async login(email: string, password: string) { return (await apiClient.post<AuthSession>('/auth/login', { email, password })).data; },
  async register(displayName: string, email: string, password: string) { return (await apiClient.post<AuthSession>('/auth/register', { displayName, email, password })).data; },
  async currentSession(): Promise<SessionUser | null> {
    try { return (await apiClient.get<{ user: SessionUser }>('/auth/session')).data.user; }
    catch (error) { if (axios.isAxiosError(error) && error.response?.status === 401) return null; throw error; }
  },
  async logout() { await apiClient.post('/auth/logout'); },
  async inviteManager(displayName: string, email: string) { return (await apiClient.post<{ email: string; expiresInDays: number; inviteToken: string }>('/auth/manager-invitations', { displayName, email })).data; },
  async acceptManagerInvite(token: string, password: string) { return (await apiClient.post<AuthSession>('/auth/manager-invitations/accept', { token, password })).data; },
};
