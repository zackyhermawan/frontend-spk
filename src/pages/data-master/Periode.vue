<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { alertConfirm, alertError, alertSuccess } from '../../utils/alert';
import { PencilSquareIcon, PlusIcon, TrashIcon } from '@heroicons/vue/16/solid';
import type { Period } from '../../interfaces/Period';
import { periodService } from '../../services/period.service';
import BasePagination from '../../components/BasePagination.vue';


// State Data
const period = ref<Period[]>([]);
const list = ref<any[]>([]);
const loading = ref(false);
const loadingData = ref(false);
const isModalOpen = ref(false);
const currentPage = ref(1)
const lastPage = ref(1)
const total = ref(0)

// State Filter & Pagination
const params = ref({
  year: '' as number | string,

});

// State Form
const form = ref({
    id: null as number | null,
    month: null as number | null,
    year: null as number | null
});

// Load Data
const loadData = async (page=1) => {
  loadingData.value = true;
  try {
    const res = await periodService.getAll(page, params.value);
    period.value = res.data.data

    const listRes = await periodService.getDropdown()
    list.value = listRes.data

    currentPage.value = res.data.current_page
    lastPage.value = res.data.last_page
    total.value = res.data.total
  } catch (error) {
    alert('Gagal mengambil data');
  } finally {
    loadingData.value = false;
  }
};

// Logic Modal
const openModal = () => {
  form.value = {
    id: null as number | null,
    month: null as number | null,
    year: null as number | null
  };

  isModalOpen.value = true;
};

const openEdit = (data: Period) => {
  form.value = {
    id: data.id,
    month: data.month,
    year: data.year
  };
  isModalOpen.value = true;
};

// Handle Submit (Create & Update)
const handleSubmit = async () => {

    if(!form.value.month || form.value.year === null) {
        alert('Semua field harus diisi');
        return;
    }

    try {
        loading.value = true;
        if (form.value.id) {
            await periodService.update(form.value.id, {
                month: form.value.month,
                year: Number(form.value.year)
            });

            alertSuccess('Data berhasil diperbarui');
        } else {
            await periodService.store({
                month: form.value.month,
                year: Number(form.value.year)
            });

            alertSuccess('Data berhasil ditambahkan');
        }

        isModalOpen.value = false;
        await loadData();
    } catch (error: any) {
        alertError(error.response?.data?.message || 'Terjadi kesalahan');
    } finally {
        loading.value = false;
    }
};

// Handle Delete
const remove = async(id:number)=>{
    const confirm = await alertConfirm(
        "Anda yakin ingin hapus data ini?",
        async()=>{
            await periodService.delete(id)
        }
    )

    if(!confirm.isConfirmed) return

    const isLastItemOnPage = period.value.length === 1

    await loadData(
        isLastItemOnPage && currentPage.value > 1
            ? currentPage.value - 1
            : currentPage.value
    )

    alertSuccess("Data berhasil dihapus")

}


onMounted(loadData);

let timeout:any = null

watch(params, ()=>{
    clearTimeout(timeout)

    timeout = setTimeout(()=>{
        loadData(1)
    },400)

},{deep:true})


</script>

<template>
    <div class="space-y-6">

    <!-- Modal -->
     <div v-if="isModalOpen" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl p-6 max-w-lg w-full space-y-4">
            <h2 class="font-bold"> {{ form.id ? "Edit" : "Tambah" }} Periode</h2>

            <div class="flex flex-col text-sm">
                <label class="text-gray-500 font-medium">Bulan</label>
                <input v-model="form.month" type="number" class="p-3 rounded-md bg-neutral-100 border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" placeholder="Masukan Bulan">
            </div>
            
            <div class="flex flex-col text-sm">
                <label class="text-gray-500 font-medium">Tahun</label>
                <input v-model="form.year" type="number" class="p-3 rounded-md bg-neutral-100 border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" placeholder="Masukan Tahun">
            </div>

            <div class="flex items-center gap-2">
                <button @click="isModalOpen = false" class="bg-gray-500 text-white rounded-md p-2 cursor-pointer w-full">Batal</button>
                <button type="submit" @click="handleSubmit" :disabled="loading" class="bg-blue-700 text-white rounded-md p-2 cursor-pointer w-full" :class="loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'">{{ loading ? "Menyimpan..." : "Simpan" }}</button>
            </div>
        </div>
    </div>
    <h1 class="font-bold text-2xl">Periode</h1>

    <div class="space-y-3">
        <div class="flex items-center justify-between w-full">
            <div class="flex items-center gap-3">
                <div class="flex flex-col text-sm">
                    <label class="text-gray-500 font-medium">Tahun</label>
                    <select v-model="params.year" class="p-3 rounded-md bg-white border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" >
                        <option value="">--Pilih Tahun--</option>
                        <option v-for="item in list" :key="item.year" :value="item.year">
                            {{ item.year }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="flex items-center gap-3">
                <button @click="openModal" class="bg-blue-700 text-white p-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-blue-800"><PlusIcon class="w-5 h-5"/>Tambah Periode</button>
            </div>
        </div>
    
        <div class="overflow-hidden rounded-xl border border-neutral-100">
            <table class="w-full border-separate border-spacing-0 bg-white">
                <thead>
                    <tr class="bg-blue-600 text-white text-xs uppercase tracking-wider">
                        <th class="p-4 text-left font-semibold ">No</th>
                        <th class="p-4 text-left font-semibold ">Bulan</th>
                        <th class="p-4 text-left font-semibold ">Tahun</th>
                        <th class="p-4 text-center font-semibold ">Aksi</th>
                    </tr>
                </thead>

                <tbody v-if="loadingData">
                    <tr v-for="i in 5" :key="i" class="animate-pulse">
                        <td v-for="j in 4" :key="j" class="p-4 border-b border-gray-100">
                            <div class="h-4 bg-gray-200 rounded w-full"></div>
                        </td>
                    </tr>
                </tbody>

                <tbody v-else-if="period.length === 0">
                    <tr>
                        <td colspan="7" class="text-center p-12 text-gray-400">
                            <div class="flex flex-col items-center">
                                <span class="text-sm italic">Belum ada data skala penilaian ditemukan</span>
                            </div>
                        </td>
                    </tr>
                </tbody>

                <tbody v-else>
                    <tr v-for="(item, index) in period" :key="item.id" 
                        class="group hover:bg-blue-50/30 transition-colors duration-200">
                        
                        <td class="p-4 text-sm text-gray-500 border-b border-gray-100">
                            {{ index + 1 }}
                        </td>
                        
                        <td class="p-4 text-sm font-mono text-gray-600 border-b border-gray-100">
                            {{ item.month_name }}
                        </td>
                        
                        <td class="p-4 border-b border-gray-100">
                            <div class="text-sm font-semibold text-gray-900">{{ item.year }}</div>
                        </td>

                        <td class="p-4 border-b border-gray-100">
                            <div class="flex items-center justify-center gap-3">
                                <button @click="openEdit(item)" 
                                        class="text-blue-600 hover:text-blue-800 p-1.5 rounded-md hover:bg-blue-100 transition-all cursor-pointer" 
                                        title="Edit">
                                    <PencilSquareIcon class="w-5 h-5"/>
                                </button>
                                <button @click="remove(item.id)" 
                                        class="text-red-500 hover:text-red-700 p-1.5 rounded-md hover:bg-red-100 transition-all cursor-pointer" 
                                        title="Hapus">
                                    <TrashIcon class="w-5 h-5"/>
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    
    <BasePagination v-if="lastPage > 1" :currentPage="currentPage" :lastPage="lastPage" @change="loadData"/>

  </div>
</template>