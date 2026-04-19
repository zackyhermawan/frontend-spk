import api from "../api/axios";
import type { RatingScale } from "../interfaces/RatingScale";

export const ratingScaleService = {
  async getAll(page = 1, filters: { search?: string } = {}) {
    const response = await api.get('/rating-scales', { params: { page, ...filters } });
    return response.data;
  },

  async getList() {
    const response = await api.get('/rating-scales/list');
    return response.data;
  },

  async store(data: {
    label: string;
    score: number;
  }) {
    const response = await api.post<RatingScale>('/rating-scales', data);
    return response.data;
  },

  async update(id: number, data: {
    label: string;
    score: number;
  }) {
    const response = await api.put<RatingScale>(`/rating-scales/${id}`, data);
    return response.data;
  },

  async delete(id: number) {
    await api.delete(`/rating-scales/${id}`);
  }
};