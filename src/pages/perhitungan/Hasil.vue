<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { periodService } from '../../services/period.service';
import { 
  TrophyIcon, 
  FunnelIcon, 
  PrinterIcon,
  StarIcon
} from '@heroicons/vue/24/outline';
import { sawService } from '../../services/saw.service';

const periods = ref<any[]>([]);
const rankings = ref<any[]>([]);
const loading = ref(false);

const filter = reactive({
  period_id: '' as any
});

const fetchRankings = async () => {
  if (!filter.period_id) return;
  
  loading.value = true;
  try {
    // Kita gunakan getAll dengan filter period_id
    // Backend Anda di EvaluationController::index sudah me-return data yang di-order by rank
    const res = await sawService.getResults(1, filter.period_id);

    rankings.value = res.data;

    console.log("Data ranking yang diterima:", rankings.value);
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};

const printReport = () => {
  window.print(); // Fungsi cetak sederhana menggunakan browser print
};

onMounted(async () => {
  const res = await periodService.getList();
  periods.value = res.data;
});
</script>

<template>
  <div class="p-8 bg-gray-50 min-h-screen print:bg-white print:p-0">
    <div class="max-w-6xl mx-auto">
      <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 print:hidden">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <TrophyIcon class="w-8 h-8 text-amber-500" />
            Hasil Ranking Kinerja
          </h1>
          <p class="text-gray-500">Laporan peringkat karyawan berdasarkan metode SAW.</p>
        </div>
        <button 
          @click="printReport" 
          v-if="rankings.length > 0"
          class="flex items-center gap-2 bg-white border border-gray-200 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition shadow-sm"
        >
          <PrinterIcon class="w-5 h-5 text-gray-600" />
          Cetak Laporan
        </button>
      </div>

      <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 mb-8 print:hidden">
        <div class="flex items-center gap-2 text-gray-400">
          <FunnelIcon class="w-5 h-5" />
          <span class="text-sm font-bold uppercase tracking-wider">Pilih Periode:</span>
        </div>
        <select 
          v-model="filter.period_id" 
          @change="fetchRankings"
          class="flex-1 max-w-xs border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-gray-50"
        >
          <option value="" disabled>-- Pilih Periode --</option>
          <option v-for="p in periods" :key="p.id" :value="p.id">
            {{ p.month_name }} {{ p.year }}
          </option>
        </select>
      </div>

      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-blue-600 text-white text-xs uppercase tracking-wider">
            <tr>
              <th class="px-8 py-5 text-xs font-bold  uppercase text-center w-20">Rank</th>
              <th class="px-6 py-5 text-xs font-bold  uppercase">Nama Karyawan</th>
              <th class="px-6 py-5 text-xs font-bold  uppercase text-center">Skor Akhir</th>
              <th class="px-6 py-5 text-xs font-bold  uppercase">Keterangan / Rekomendasi</th>
            </tr>
          </thead>
          <tbody v-if="!filter.period_id" class="print:hidden">
            <td colspan="4" class="px-6 py-12 text-center text-gray-400 italic">Silakan pilih periode untuk melihat hasil ranking.</td>
          </tbody>
          <tbody v-else-if="loading">
              <tr v-for="i in 5" :key="i" class="animate-pulse">
                  <td v-for="j in 4" :key="j" class="p-4 border-b border-gray-100">
                      <div class="h-4 bg-gray-200 rounded w-full"></div>
                  </td>
              </tr>
          </tbody>
          <tbody v-else-if="rankings.length === 0">
              <tr>
                  <td colspan="7" class="text-center p-12 text-gray-400">
                      <div class="flex flex-col items-center">
                          <span class="text-sm italic">Belum ada data ranking ditemukan</span>
                      </div>
                  </td>
              </tr>
          </tbody>
          <tbody v-else class="divide-y divide-gray-50">
            <tr v-for="(rank, index) in rankings" :key="rank.id" class="hover:bg-gray-50/80 transition-colors">
              <td class="px-8 py-5 text-center">
                <div 
                  :class="[
                    index === 0 ? 'bg-amber-100 text-amber-700 ring-amber-200' : 
                    index === 1 ? 'bg-slate-100 text-slate-700 ring-slate-200' :
                    index === 2 ? 'bg-orange-100 text-orange-700 ring-orange-200' : 
                    'bg-gray-100 text-gray-600 ring-gray-100'
                  ]"
                  class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ring-4"
                >
                  {{ rank.rank }}
                </div>
              </td>
              <td class="px-6 py-5">
                <div class="flex flex-col">
                  <span class="font-bold text-gray-900">{{ rank.employee.name }}</span>
                  <span class="text-xs text-gray-400 font-mono">{{ rank.employee.code }}</span>
                </div>
              </td>
              <td class="px-6 py-5 text-center font-mono font-bold text-indigo-600 text-lg">
                {{ rank.final_score }}
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                    <StarIcon 
                    v-if="rank.final_score >= 0.95" 
                    class="w-5 h-5 text-amber-400 fill-amber-400" 
                    />

                    <StarIcon 
                    v-if="index === 0" 
                    class="w-5 h-5 text-amber-400 fill-amber-400" 
                    />
                  <span 
                    :class="[
                        rank.final_score >= 0.85 ? 'text-emerald-700 font-bold' :
                        rank.final_score >= 0.80 ? 'text-blue-700 font-semibold' :
                        rank.final_score >= 0.60 ? 'text-gray-700' :
                        rank.final_score >= 0.40 ? 'text-orange-600 italic' :
                        'text-rose-700 italic font-bold'
                    ]"
                    >
                    {{ rank.result_note }}
                    </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="hidden print:block mt-12 text-right">
        <p class="text-gray-600">Dicetak pada: {{ new Date().toLocaleDateString('id-ID') }}</p>
        <div class="mt-20">
          <p class="font-bold border-t border-black inline-block pt-2 min-w-[200px] text-center">Kepala Bengkel / HRD</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@media print {
  .print\:hidden { display: none !important; }
}
</style>