<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { dashboardService } from '../services/dashboard.service';
import { periodService } from '../services/period.service';
import { Doughnut, Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  Title, Tooltip, Legend, ArcElement, CategoryScale,
  LinearScale, PointElement, LineElement
} from 'chart.js';

// Registrasi komponen Chart.js
ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale, PointElement, LineElement);

// State Data
const periods = ref<any[]>([]);
const summary = ref<any>({
  cards: { total_employee: 0, average_score: 0, need_attention: 0 },
  top_performers: [],
  charts: { doughnut: [], line: [] }
});
const loading = ref(true);
const selectedPeriodId = ref<number | null>(null);

// Mengambil Data
const fetchData = async () => {
  loading.value = true; // Aktifkan skeleton
  try {
    const data = await dashboardService.getSummary(selectedPeriodId.value || undefined);
    summary.value = data;
  } catch (error) {
    console.error(error);
  } finally {
    // Beri sedikit delay (opsional) agar transisi tidak terlalu kaget
    setTimeout(() => { loading.value = false; }, 500);
  }
};

// Konfigurasi Chart Doughnut (Distribusi)
const doughnutData = computed(() => ({
  labels: summary.value.charts.doughnut.map((d: any) => d.result_note || 'N/A'),
  datasets: [{
    backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'],
    data: summary.value.charts.doughnut.map((d: any) => d.total)
  }]
}));

// Konfigurasi Chart Line (Trend)
const lineData = computed(() => ({
  labels: summary.value.charts.line.map((l: any) => `Bln ${l.month}`),
  datasets: [{
    label: 'Rata-rata Nilai',
    borderColor: '#4f46e5',
    backgroundColor: '#4f46e5',
    data: summary.value.charts.line.map((l: any) => l.avg),
    fill: false,
    tension: 0.4
  }]
}));

const doughnutOptions = { responsive: true, maintainAspectRatio: false };
const lineOptions = { responsive: true, maintainAspectRatio: false };

onMounted(async () => {
  // Ambil list periode untuk dropdown
  const perRes = await periodService.getList();
  periods.value = perRes.data;
  
  // Ambil data dashboard pertama kali
  await fetchData();
});
</script>

<template>
  <div class="space-y-6 ">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold text-2xl">Dashboard Analisis</h1>
        <p class="text-sm text-gray-500">Pantau performa karyawan berdasarkan periode.</p>
      </div>

      <div class="flex items-center gap-3">
        <div class="flex flex-col">
          <label class="text-xs font-bold text-gray-400 uppercase mb-1">Pilih Periode</label>
          <select 
            v-model="selectedPeriodId" 
            @change="fetchData"
            class="px-4 py-2 rounded-lg border border-neutral-300 outline-none bg-white text-sm shadow-sm focus:ring-2 focus:ring-blue-500"
          >
            <option :value="null">Terbaru (Otomatis)</option>
            <option v-for="p in periods" :key="p.id" :value="p.id">
              Bulan {{ p.month }} - {{ p.year }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <template v-if="loading">
        <div v-for="i in 3" :key="i" class="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 animate-pulse">
          <div class="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div class="h-8 bg-gray-200 rounded w-1/3"></div>
        </div>
      </template>
      <template v-else>
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
          <h3 class="text-gray-500 text-sm font-medium">Total Karyawan Aktif</h3>
          <p class="text-3xl font-bold mt-2 text-gray-800">{{ summary.cards.total_employee }}</p>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
          <h3 class="text-gray-500 text-sm font-medium">Rata-rata Skor</h3>
          <p class="text-3xl font-bold mt-2 text-blue-600">{{ summary.cards.average_score }}</p>
        </div>
  
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
          <h3 class="text-gray-500 text-sm font-medium">Perlu Evaluasi (Skor < 0.4)</h3>
          <p class="text-3xl font-bold mt-2 text-rose-600">{{ summary.cards.need_attention }}</p>
        </div>
      </template>

    </div>

    <div class="grid lg:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
        <h3 class="font-bold mb-6 text-gray-700">Distribusi Performa</h3>
        <div v-if="loading" class="h-64 flex items-center justify-center animate-pulse">
          <div class="w-48 h-48 bg-gray-100 rounded-full border-[20px] border-gray-200"></div>
        </div>
        <div v-else class="h-64">
          <Doughnut :data="doughnutData" :options="doughnutOptions" />
        </div>
      </div>

      <div class="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
        <h3 class="font-bold mb-6 text-gray-700">Trend Nilai</h3>
        <div v-if="loading" class="h-64 flex flex-col justify-end gap-2 animate-pulse px-4">
          <div class="flex items-end gap-4 h-full">
            <div v-for="i in 6" :key="i" class="flex-1 bg-gray-100 rounded-t" :style="{height: (20 + (i*10)) + '%'}"></div>
          </div>
          <div class="h-4 bg-gray-100 rounded w-full"></div>
        </div>
        <div v-else class="h-64">
          <Line :data="lineData" :options="lineOptions" />
        </div>
      </div>
    </div>

    <div class="space-y-4">
      <h3 class="font-bold text-lg text-gray-800">Peringkat 5 Terbaik</h3>
      <div class="overflow-hidden rounded-xl border border-neutral-200 shadow-sm bg-white">
        <table class="w-full border-separate border-spacing-0">
          <thead>
            <tr class="bg-blue-600 text-white text-xs uppercase tracking-wider">
              <th class="p-4 text-left font-bold">Rank</th>
              <th class="p-4 text-left font-bold">Nama</th>
              <th class="p-4 text-left font-bold">Skor Akhir</th>
              <th class="p-4 text-left font-bold">Status/Keterangan</th>
            </tr>
          </thead>
          <tbody class="text-sm">
            <template v-if="loading">
              <tr v-for="i in 5" :key="i" class="animate-pulse">
                <td class="p-4 border-t border-neutral-100">
                  <div class="w-8 h-8 bg-gray-200 rounded-full"></div>
                </td>
                <td class="p-4 border-t border-neutral-100">
                  <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div class="h-3 bg-gray-100 rounded w-1/2"></div>
                </td>
                <td class="p-4 border-t border-neutral-100">
                  <div class="h-4 bg-gray-200 rounded w-12 mx-auto"></div>
                </td>
                <td class="p-4 border-t border-neutral-100">
                  <div class="h-6 bg-gray-100 rounded-full w-20"></div>
                </td>
              </tr>
            </template>

            <template v-else>
              <tr v-for="evaluasi in summary.top_performers" :key="evaluasi.id" class="hover:bg-blue-50/50 transition-colors">
              <td class="p-4 border-t border-neutral-100">
                <span class="w-8 h-8 rounded-full flex items-center justify-center font-bold bg-amber-100 text-amber-700">
                  {{ evaluasi.rank }}
                </span>
              </td>
              <td class="p-4 border-t border-neutral-100">
                <div class="font-bold text-gray-900">{{ evaluasi.employee.name }}</div>
                <div class="text-[10px] text-gray-400">{{ evaluasi.employee.code }}</div>
              </td>
              <td class="p-4 border-t border-neutral-100 font-mono font-bold text-blue-700">
                {{ evaluasi.final_score }}
              </td>
              <td class="p-4 border-t border-neutral-100">
                <span :class="{
                  'bg-emerald-100 text-emerald-700': evaluasi.final_score >= 0.8,
                  'bg-blue-100 text-blue-700': evaluasi.final_score < 0.8 && evaluasi.final_score >= 0.6,
                  'bg-rose-100 text-rose-700': evaluasi.final_score < 0.6
                }" class="px-3 py-1 rounded-full text-xs font-semibold">
                  {{ evaluasi.result_note }}
                </span>
              </td>
            </tr>
            </template>
            
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>