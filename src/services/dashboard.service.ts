import api from "../api/axios";

export const dashboardService = {
  async getSummary(periodId?: number) {
    const response = await api.get('/dashboard', {
      params: { period_id: periodId }
    });
    return response.data;
  }
};