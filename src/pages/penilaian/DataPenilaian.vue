<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { evaluationService } from '../../services/evaluation.service';
import { periodService } from '../../services/period.service';
import BasePagination from '../../components/BasePagination.vue';

const evaluations = ref<any[]>([]);
const periods = ref<any[]>([]);
const loading = ref(false);

const currentPage = ref(1)
const lastPage = ref(1)
const total = ref(0)

const params = ref({
  period_id: '' as any
});

const loadData = async (page = 1) => {

  loading.value = true;

  try {

    const res = await evaluationService.getAll(page, params.value);

    evaluations.value = res.data.data;

    currentPage.value = res.data.current_page;
    lastPage.value = res.data.last_page;
    total.value = res.data.total;

    // ambil list periode
    const listRes = await periodService.getList();

    periods.value = listRes.data;

  } finally {

    loading.value = false;

  }

};

const deleteData = async (id: number) => {

  if (confirm('Hapus penilaian ini?')) {

    await evaluationService.delete(id);

    loadData();

  }

};

onMounted(() => {

  loadData();

});

let timeout:any = null

watch(params, () => {

  clearTimeout(timeout);

  timeout = setTimeout(() => {

    loadData(1);

  }, 400);

}, { deep: true });

</script>

<template>
  <div class="space-y-6">
    <h1 class="font-bold text-2xl">Riwayat Evaluasi</h1>

    <div class="space-y-3">
      <div class="flex items-center justify-between w-full">
        <div class="flex items-center gap-3">
          <div class="flex flex-col text-sm">
            <label class="text-gray-500 font-medium">Filter Periode</label>
            <select 
              v-model="params.period_id" 
              class="p-3 rounded-md bg-white border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm"
            >
              <option value="">Semua Periode</option>
              <option v-for="p in periods" :key="p.id" :value="p.id">
                {{ p.month_name }} {{ p.year }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <div class="overflow-hidden rounded-xl border border-neutral-100">
        <table class="w-full border-separate border-spacing-0 bg-white">
          <thead>
            <tr class="bg-blue-600 text-white text-xs uppercase tracking-wider">
              <th class="p-4 text-left font-semibold">NIK</th>
              <th class="p-4 text-left font-semibold">Karyawan</th>
              <th class="p-4 text-left font-semibold">Kriteria</th>
              <th class="p-4 text-left font-semibold">Nilai (Label)</th>
              <th class="p-4 text-left font-semibold">Skor</th>
            </tr>
          </thead>

          <tbody v-if="loading">
            <tr v-for="i in 5" :key="i" class="animate-pulse">
              <td v-for="j in 5" :key="j" class="p-4 border-b border-gray-100">
                <div class="h-4 bg-gray-200 rounded w-full"></div>
              </td>
            </tr>
          </tbody>

          <tbody v-else-if="evaluations.length === 0">
            <tr>
              <td colspan="5" class="text-center p-12 text-gray-400">
                <div class="flex flex-col items-center">
                  <span class="text-sm italic">Belum ada data riwayat ditemukan</span>
                </div>
              </td>
            </tr>
          </tbody>

          <tbody v-else>
              <tr 
                v-for="item in evaluations" 
                :key="item.id"
                class="group hover:bg-blue-50/30 transition-colors duration-200"
              >
                <td class="p-4 text-sm font-semibold text-gray-900 border-b border-gray-100">
                  {{ item.evaluation.employee.code }}
                </td>

                <td class="p-4 text-sm font-semibold text-gray-900 border-b border-gray-100">
                  {{ item.evaluation.employee.name }}
                </td>

                <td class="p-4 text-sm text-gray-600 border-b border-gray-100">
                  {{ item.criteria.name }}
                </td>

                <td class="p-4 border-b border-gray-100">
                  <span class="bg-blue-100 text-blue-700 px-2.5 py-1 rounded-md text-xs font-bold">
                    {{ item.rating_scale.label }}
                  </span>
                </td>

                <td class="p-4 text-sm font-mono text-gray-600 border-b border-gray-100">
                  {{ item.rating_scale.score }}
                </td>

                
              </tr>
          </tbody>
        </table>
      </div>
    </div>

    <BasePagination v-if="lastPage > 1" :currentPage="currentPage" :lastPage="lastPage" @change="loadData"/>
  </div>
</template>