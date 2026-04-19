import api from "../api/axios";


export const sawService = {
  /**
   * Menjalankan kalkulasi SAW berdasarkan periodId
   * Ini akan memicu proses: 
   * 1. Pembentukan Matrix
   * 2. Normalisasi (Benefit/Cost)
   * 3. Perkalian Bobot
   * 4. Perangkingan & Update ke Database
   */
  async calculate(periodId: number) {
    const response = await api.post(`/saw/calculate/${periodId}`);
    return response.data;
  },

  /**
   * Mengambil hasil perangkingan yang sudah ada tanpa menghitung ulang
   * (Opsional, jika Anda ingin memisahkan view hasil dan proses hitung)
   */
  async getResults(page = 1, periodId: number) {
    const response = await api.get(`/saw/results/${periodId}`, {
      params: {
        page
      }
    });
    return response.data;
  }
};