import api from "../api/axios";
import type { Criteria } from "../interfaces/Criteria";

export const criteriaService = {
  async getAll(page = 1, filters: { search?: string } = {}) {
    const response = await api.get('/criterias', { params: { page, ...filters } });
    return response.data;
  },

  async getList() {
    const response = await api.get('/criterias/list');
    return response.data;
  },

  async getTotalWeight() {
    const response = await api.get<number>('/criterias/total-weight');
    return response.data;
  },

  async store(data: {
    name: string;
    type: 'benefit' | 'cost';
    weight: number;
  }) {
    const response = await api.post<Criteria>('/criterias', data);
    return response.data;
  },

  async update(id: number, data: {
    name: string;
    type: 'benefit' | 'cost';
    weight: number;
  }) {
    const response = await api.put<Criteria>(`/criterias/${id}`, data);
    return response.data;
  },

  async delete(id: number) {
    await api.delete(`/criterias/${id}`);
  }
};