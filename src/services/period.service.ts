import api from "../api/axios";
import type { Period } from "../interfaces/Period";

export const periodService = {
  async getAll(page = 1, filters: { year?: number | string } = {}) {
    const response = await api.get('/periods', { params: { page, ...filters } });
    return response.data;
  },

  async getList() {
    const response = await api.get('/periods/list');
    return response.data;
  },
  
  async getDropdown() {
    const response = await api.get('/periods/dropdown');
    return response.data;
  },

  async store(data: {
    month: number;
    year: number;
  }) {
    const response = await api.post<Period>('/periods', data);
    return response.data;
  },

  async update(id: number, data: {
    month: number;
    year: number;
  }) {
    const response = await api.put<Period>(`/periods/${id}`, data);
    return response.data;
  },

  async delete(id: number) {
    await api.delete(`/periods/${id}`);
  }
};