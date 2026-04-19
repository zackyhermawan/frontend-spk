import api from '../api/axios';
import type { AuthResponse } from '../interfaces/Auth';

export const authService = {
  async login(payload: any): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/login', payload);
    return response.data;
  },

  async register(payload: any): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/register', payload);
    return response.data;
  },

  async logout(): Promise<void> {
    await api.post('/logout');
  }
};