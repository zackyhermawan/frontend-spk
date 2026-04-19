import api from "../api/axios";

export const evaluationService = {
  /**
   * Mengambil semua data evaluasi dengan pagination & filter
   */
  async getAll(page = 1, filters: { period_id?: number; employee_id?: number } = {}) {
    const response = await api.get('/employee-evaluations', { 
      params: { page, ...filters } 
    });
    return response.data;
  },

  /**
   * Mengambil data evaluasi berdasarkan periode tertentu (untuk tabel penilaian)
   */
  async getByPeriod(periodId: number) {
    const response = await api.get(`/employee-evaluations/period/${periodId}`);
    return response.data; // Pastikan ini mengembalikan Array
},

  /**
   * Detail satu evaluasi
   */
  async findById(id: number) {
    const response = await api.get(`/employee-evaluations/${id}`);
    return response.data;
  },

  /**
   * Simpan nilai secara massal (Batch)
   * Mengirim data period_id dan array evaluations berisi employee & criteria
   */
  async storeBatch(data: {
    period_id: number;
    evaluations: Array<{
      employee_id: number;
      criteria_id: number;
      rating_scale_id: number;
      score: number;
    }>;
  }) {
    const response = await api.post('/employee-evaluations/batch', data);
    return response.data;
  },

  /**
   * Update satu data evaluasi (Induk)
   */
  async update(id: number, data: {
    employee_id: number;
    criteria_id: number;
    rating_scale_id: number;
    period_id: number;
  }) {
    const response = await api.put(`/employee-evaluations/${id}`, data);
    return response.data;
  },

  /**
   * Menghapus data evaluasi
   */
  async delete(id: number) {
    await api.delete(`/employee-evaluations/${id}`);
  },

  /**
   * Proyeksi Kalkulasi SAW
   * Memanggil logic perhitungan di backend dan mengembalikan hasil ranking
   */
  async calculateSaw(periodId: number) {
    const response = await api.post(`/saw/calculate/${periodId}`);
    return response.data;
  }
};