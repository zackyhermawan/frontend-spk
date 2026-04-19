<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { periodService } from '../../services/period.service';
import { sawService } from '../../services/saw.service';
import { 
  CalculatorIcon, 
  CheckCircleIcon, 
  ExclamationCircleIcon,
  ArrowPathIcon 
} from '@heroicons/vue/24/outline';

const periods = ref<any[]>([]);
const selectedPeriodId = ref<number | null>(null);
const loading = ref(false);
const processStatus = ref<'idle' | 'success' | 'error'>('idle');
const resultData = ref<any[]>([]);

const fetchPeriods = async () => {
  const res = await periodService.getList();
  periods.value = res.data;
};

const handleCalculate = async () => {
  if (!selectedPeriodId.value) return alert('Silakan pilih periode terlebih dahulu');
  
  loading.value = true;
  processStatus.value = 'idle';
  
  try {
    // Memanggil service saw.calculate(id)
    const res = await sawService.calculate(selectedPeriodId.value);
    resultData.value = res;
    processStatus.value = 'success';
  } catch (error) {
    console.error(error);
    processStatus.value = 'error';
    alert('Gagal melakukan perhitungan. Pastikan data nilai karyawan sudah lengkap untuk periode ini.');
  } finally {
    loading.value = false;
  }
};

onMounted(fetchPeriods);
</script>

<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <div class="max-w-3xl mx-auto">
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold text-gray-900">Proses Algoritma SAW</h1>
        <p class="text-gray-500 mt-2">Sistem akan melakukan normalisasi matrix dan perhitungan bobot kriteria secara otomatis.</p>
      </div>

      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-bold text-gray-700 mb-2">Periode Penilaian</label>
            <select 
              v-model="selectedPeriodId" 
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-lg"
              :disabled="loading"
            >
              <option :value="null" disabled>-- Pilih Periode Penilaian --</option>
              <option v-for="p in periods" :key="p.id" :value="p.id">
                {{ p.month_name }} {{ p.year }}
              </option>
            </select>
          </div>

          <div class="bg-indigo-50 rounded-2xl p-5 border border-indigo-100">
            <h4 class="text-indigo-900 font-bold text-sm mb-3 uppercase tracking-wider">Tahapan yang akan dijalankan:</h4>
            <ul class="space-y-3">
              <li class="flex items-center gap-3 text-sm text-indigo-700">
                <div class="w-6 h-6 rounded-full bg-indigo-200 flex items-center justify-center text-xs font-bold">1</div>
                Pembentukan Matrix Keputusan berdasarkan nilai evaluasi.
              </li>
              <li class="flex items-center gap-3 text-sm text-indigo-700">
                <div class="w-6 h-6 rounded-full bg-indigo-200 flex items-center justify-center text-xs font-bold">2</div>
                Normalisasi nilai (Benefit & Cost) sesuai tipe kriteria.
              </li>
              <li class="flex items-center gap-3 text-sm text-indigo-700">
                <div class="w-6 h-6 rounded-full bg-indigo-200 flex items-center justify-center text-xs font-bold">3</div>
                Perangkingan skor akhir dan penentuan status kinerja.
              </li>
            </ul>
          </div>

          <button 
            @click="handleCalculate"
            :disabled="loading || !selectedPeriodId"
            class="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg"
            :class="[
              loading 
                ? 'bg-gray-400 cursor-not-allowed text-white' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
            ]"
          >
            <ArrowPathIcon v-if="loading" class="w-6 h-6 animate-spin" />
            <CalculatorIcon v-else class="w-6 h-6" />
            {{ loading ? 'Sedang Menghitung...' : 'Mulai Perhitungan Sekarang' }}
          </button>
        </div>
      </div>

      <div v-if="processStatus !== 'idle'" class="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <div 
          v-if="processStatus === 'success'" 
          class="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-center gap-4"
        >
          <CheckCircleIcon class="w-12 h-12 text-emerald-500" />
          <div>
            <h3 class="font-bold text-emerald-900 text-lg">Perhitungan Berhasil!</h3>
            <p class="text-emerald-700">Data peringkat untuk {{ resultData.length }} karyawan telah diperbarui. Silakan cek di menu Hasil Ranking.</p>
          </div>
        </div>

        <div 
          v-if="processStatus === 'error'" 
          class="bg-rose-50 border border-rose-100 p-6 rounded-2xl flex items-center gap-4"
        >
          <ExclamationCircleIcon class="w-12 h-12 text-rose-500" />
          <div>
            <h3 class="font-bold text-rose-900 text-lg">Perhitungan Gagal</h3>
            <p class="text-rose-700">Terjadi kesalahan teknis atau data input belum lengkap. Pastikan semua karyawan sudah dinilai.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>