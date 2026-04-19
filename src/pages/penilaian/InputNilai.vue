<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { employeeService } from '../../services/employee.service';
import { criteriaService } from '../../services/criteria.service';
import { ratingScaleService } from '../../services/ratingScale.service';
import { periodService } from '../../services/period.service';
import { evaluationService } from '../../services/evaluation.service';
import { CheckIcon, ArrowPathIcon } from '@heroicons/vue/24/outline';
import { alertError, alertSuccess } from '../../utils/alert';

// State Data Master
const employees = ref<any[]>([]);
const criterias = ref<any[]>([]);
const ratings = ref<any[]>([]);
const periods = ref<any[]>([]);
const loading = ref(false);
const isSubmitting = ref(false);

// Form State
const form = reactive({
  period_id: null as number | null,
  // Format: { "karyawanID_kriteriaID": ratingScaleID }
  values: {} as Record<string, number | undefined>
});

// 1. Ambil Data Master saat halaman dimuat
const fetchMasterData = async () => {
  loading.value = true;
  try {
    const [empRes, critRes, rateRes, perRes] = await Promise.all([
      employeeService.getActive(),
      criteriaService.getList(),
      ratingScaleService.getList(),
      periodService.getList()
    ]);
    employees.value = empRes.data;
    criterias.value = critRes.data;
    ratings.value = rateRes.data;
    periods.value = perRes.data;
  } catch (error) {
    console.error("Gagal mengambil data master", error);
  } finally {
    loading.value = false;
  }
};

// 2. Ambil data yang sudah ada di database saat Periode dipilih
const loadExistingRatings = async () => {
  if (!form.period_id) return;
  
  loading.value = true;
  form.values = {}; 

  try {
    const response = await evaluationService.getByPeriod(form.period_id);
    
    // VALIDASI: Pastikan data adalah array. 
    // Jika API membungkusnya dalam 'data', gunakan response.data
    const dataArray = Array.isArray(response) ? response : (response.data || []);

    const newValues: Record<string, number> = {};

    // Gunakan dataArray yang sudah divalidasi
    dataArray.forEach((evaluasi: any) => {
      if (evaluasi.details) {
        evaluasi.details.forEach((detail: any) => {
          const key = `${evaluasi.employee_id}_${detail.criteria_id}`;
          // Pastikan ID rating adalah Number agar sinkron dengan select box
          newValues[key] = Number(detail.rating_scale_id);
        });
      }
    });

    form.values = newValues;
    console.log("Data berhasil dipetakan:", form.values);

  } catch (error) {
    console.error("Gagal memuat data:", error);
  } finally {
    loading.value = false;
  }
};

// 3. Simpan Semua Penilaian
const submitBatch = async () => {
  if (!form.period_id) return alert('Pilih periode terlebih dahulu!');
  
  isSubmitting.value = true;
  const evaluations: any[] = [];

  // Kita iterasi berdasarkan data yang tampil di tabel
  employees.value.forEach(emp => {
    criterias.value.forEach(crit => {
      const ratingId = form.values[`${emp.id}_${crit.id}`];
      
      if (ratingId) {
        const score = ratings.value.find(r => r.id === ratingId)?.score || 0;
        evaluations.push({
          employee_id: emp.id,
          criteria_id: crit.id,
          rating_scale_id: ratingId,
          score: score
        });
      }
    });
  });

  if (evaluations.length === 0) {
    isSubmitting.value = false;
    return alertError('Belum ada nilai yang diisi!');
  }

  try {
    await evaluationService.storeBatch({
      period_id: form.period_id,
      evaluations
    });
    alertSuccess("Penilaian berhasil disimpan!");
  } catch (e) {
    alertError("Gagal menyimpan penilaian. Pastikan semua data sudah benar.");
    console.error("Error saat menyimpan penilaian:", e);
  } finally {
    isSubmitting.value = false;
  }
};

onMounted(fetchMasterData);
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="font-bold text-2xl">Input Penilaian</h1>
        <p class="text-sm text-gray-500">Masukkan bobot nilai untuk setiap kriteria karyawan.</p>
      </div>

      <div class="w-full md:w-64">
        <label class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">Periode</label>
        <select 
          v-model="form.period_id" 
          @change="loadExistingRatings"
          class="w-full p-3 rounded-md bg-white border border-neutral-200 outline-none focus:border-blue-500 transition-all text-sm"
        >
          <option :value="null" disabled>-- Pilih Periode --</option>
          <option v-for="p in periods" :key="p.id" :value="p.id">
            {{ p.month_name }} {{ p.year }}
          </option>
        </select>
      </div>
    </div>

    <div class="space-y-3">
      <div v-if="form.period_id" class="overflow-x-auto rounded-xl border border-neutral-100 shadow-sm">
        <table class="w-full border-separate border-spacing-0 bg-white">
          <thead>
            <tr class="bg-blue-600 text-white text-xs uppercase tracking-wider">
              <th class="p-4 text-left font-semibold sticky left-0 bg-blue-600 z-10 min-w-[200px]">Karyawan</th>
              <th v-for="c in criterias" :key="c.id" class="p-4 text-center font-semibold min-w-[150px]">
                {{ c.name }} <br/>
                <span class="text-[10px] opacity-80 lowercase">({{ c.type }})</span>
              </th>
            </tr>
          </thead>

          <tbody v-if="loading">
            <tr v-for="i in 5" :key="i" class="animate-pulse">
              <td :colspan="criterias.length + 1" class="p-4 border-b border-gray-100">
                <div class="h-8 bg-gray-100 rounded w-full"></div>
              </td>
            </tr>
          </tbody>

          <tbody v-else-if="employees.length === 0">
            <tr>
              <td :colspan="criterias.length + 1" class="text-center p-12 text-gray-400">
                Belum ada data karyawan aktif.
              </td>
            </tr>
          </tbody>

          <tbody v-else>
            <tr v-for="emp in employees" :key="emp.id" class="group hover:bg-blue-50/30 transition-colors">
              <td class="p-4 text-sm font-semibold text-gray-900 border-b border-gray-100 sticky left-0 bg-white group-hover:bg-blue-50/30 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                {{ emp.name }}
                <div class="text-[10px] text-gray-400 font-normal">{{ emp.code }}</div>
              </td>

              <td v-for="crit in criterias" :key="crit.id" class="p-3 border-b border-gray-100">
                <select 
                  v-model="form.values[`${emp.id}_${crit.id}`]"
                  class="w-full p-2 bg-neutral-50 border border-neutral-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  :disabled="!form.period_id"
                >
                  <option :value="undefined">-</option>
                  <option v-for="r in ratings" :key="r.id" :value="Number(r.id)">
                    {{ r.label }} ({{ r.score }})
                  </option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex justify-end pt-4">
      <button 
        @click="submitBatch" 
        :disabled="isSubmitting || !form.period_id"
        class="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-10 py-3 rounded-lg font-bold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ArrowPathIcon v-if="isSubmitting" class="w-5 h-5 animate-spin" />
        <CheckIcon v-else class="w-5 h-5" />
        {{ isSubmitting ? 'Menyimpan...' : 'Simpan Semua Penilaian' }}
      </button>
    </div>
  </div>
</template>