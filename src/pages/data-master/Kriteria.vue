<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { criteriaService } from '../../services/criteria.service';
import type { Criteria } from '../../interfaces/Criteria';
import { alertConfirm, alertError, alertSuccess } from '../../utils/alert';
import { PencilSquareIcon, PlusIcon, TrashIcon } from '@heroicons/vue/16/solid';


// State Data
const criterias = ref<Criteria[]>([]);
const loading = ref(false);
const loadingData = ref(false);
const isModalOpen = ref(false);
const currentPage = ref(1)
const lastPage = ref(1)
const total = ref(0)

// State Filter & Pagination
const params = ref({
  search: '',
  type: '',
});

// State Form
const form = ref({
  id: null as number | null,
  name: '',
  type: '' as 'benefit' | 'cost' | '',
  weight: null as number | null
});

// Load Data
const loadData = async (page=1) => {
  loadingData.value = true;
  try {
    const res = await criteriaService.getAll(page, params.value);
    criterias.value = res.data.data;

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
    name: '',
    type: '',
    weight: null as number | null

  };

  isModalOpen.value = true;
};

const openEdit = (data: Criteria) => {
  form.value = {
    id: data.id,
    name: data.name,
    type: data.type as 'benefit' | 'cost',
    weight: data.weight
  };
  isModalOpen.value = true;
};

// Handle Submit (Create & Update)
const handleSubmit = async () => {
  if (!['benefit', 'cost'].includes(form.value.type)) {
    alert('Tipe kriteria harus "benefit" atau "cost"');
    return;
  }
  try {
    loading.value = true;
    if (form.value.id) {
      await criteriaService.update(form.value.id, {
        name: form.value.name,
        type: form.value.type as 'benefit' | 'cost',
        weight: Number(form.value.weight)
      });

      alertSuccess("Kriteria berhasil diperbarui")
    } else {
      await criteriaService.store({
        name: form.value.name,
        type: form.value.type as 'benefit' | 'cost',
        weight: Number(form.value.weight)
      });

      alertSuccess("Kriteria berhasil ditambahkan");
    }

    isModalOpen.value = false;
    await loadData();
  } catch (error: any) {
    alertError(error.response?.data?.message || 'Terjadi kesalahan')
  } finally {
    loading.value = false;
  }
};

// Handle Delete
const remove = async(id:number)=>{
    const confirm = await alertConfirm(
        "Anda yakin ingin hapus data ini?",
        async()=>{
            await criteriaService.delete(id)
        }
    )

    if(!confirm.isConfirmed) return

    const isLastItemOnPage = criterias.value.length === 1

    await loadData(
        isLastItemOnPage && currentPage.value > 1
            ? currentPage.value - 1
            : currentPage.value
    )

    alertSuccess("Data berhasil dihapus")

}

const typeColor: any = {
    benefit: 'bg-green-100 text-green-700 border border-green-300',
    cost: 'bg-orange-100 text-orange-700 border border-orange-300'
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
            <h2 class="font-bold"> {{ form.id ? "Edit" : "Tambah" }} Kriteria</h2>
            
            <div class="flex flex-col text-sm">
                <label class="text-gray-500 font-medium">Nama Kriteria</label>
                <input v-model="form.name" type="text" class="p-3 rounded-md bg-neutral-100 border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" placeholder="Masukan Nama Kriteria">
            </div>

            <div class="flex flex-col text-sm">
                <label class="text-gray-500 font-medium">Tipe</label>
                <select v-model="form.type" class="p-3 rounded-md bg-white border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" >
                    <option value="">--Pilih Tipe--</option>
                    <option value="benefit">Benefit</option>
                    <option value="cost">Cost</option>
                </select>
            </div>

            <div class="flex flex-col text-sm">
                <label class="text-gray-500 font-medium">Bobot</label>
                <input v-model="form.weight" type="number" step="0.01" class="p-3 rounded-md bg-neutral-100 border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" placeholder="Masukan Bobot">
            </div>

            <div class="flex items-center gap-2">
                <button @click="isModalOpen = false" class="bg-gray-500 text-white rounded-md p-2 cursor-pointer w-full">Batal</button>
                <button type="submit" @click="handleSubmit" :disabled="loading" class="bg-blue-700 text-white rounded-md p-2 cursor-pointer w-full" :class="loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'">{{ loading ? "Menyimpan..." : "Simpan" }}</button>
            </div>
        </div>
    </div>
    <h1 class="font-bold text-2xl">Kriteria</h1>

    <div class="space-y-3">
        <div class="flex items-center justify-between w-full">
            <div class="flex items-center gap-3">
                <div class="flex flex-col">
                    <label class="text-sm font-medium text-gray-500 mb-1">Cari Kriteria</label>
                    <input v-model="params.search" type="text" placeholder="Cari" class="px-4 py-2 w-80 rounded-lg border border-neutral-300 outline-none bg-white text-sm">
                </div>

                <div class="flex flex-col text-sm">
                    <label class="text-gray-500 font-medium">Tipe</label>
                    <select v-model="params.type" class="p-3 rounded-md bg-white border border-neutral-200 outline-none placeholder:text-gray-400 placeholder:text-sm" >
                        <option value="">--Pilih Tipe--</option>
                        <option value="benefit">Benefit</option>
                        <option value="cost">Cost</option>
                    </select>
                </div>
            </div>

            <div class="flex items-center gap-3">
                <button @click="openModal" class="bg-blue-700 text-white p-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-blue-800"><PlusIcon class="w-5 h-5"/>Tambah Kriteria</button>
            </div>
        </div>
    
        <div class="overflow-hidden rounded-xl border border-neutral-100">
            <table class="w-full border-separate border-spacing-0 bg-white">
                <thead>
                    <tr class="bg-blue-600 text-white text-xs uppercase tracking-wider">
                        <th class="p-4 text-left font-semibold ">No</th>
                        <th class="p-4 text-left font-semibold ">Nama Kriteria</th>
                        <th class="p-4 text-left font-semibold ">Bobot</th>
                        <th class="p-4 text-left font-semibold ">Tipe</th>
                        <th class="p-4 text-center font-semibold ">Aksi</th>
                    </tr>
                </thead>

                <tbody v-if="loadingData">
                    <tr v-for="i in 5" :key="i" class="animate-pulse">
                        <td v-for="j in 5" :key="j" class="p-4 border-b border-gray-100">
                            <div class="h-4 bg-gray-200 rounded w-full"></div>
                        </td>
                    </tr>
                </tbody>

                <tbody v-else-if="criterias.length === 0">
                    <tr>
                        <td colspan="7" class="text-center p-12 text-gray-400">
                            <div class="flex flex-col items-center">
                                <span class="text-sm italic">Belum ada data kriteria ditemukan</span>
                            </div>
                        </td>
                    </tr>
                </tbody>

                <tbody v-else>
                    <tr v-for="(item, index) in criterias" :key="item.id" 
                        class="group hover:bg-blue-50/30 transition-colors duration-200">
                        
                        <td class="p-4 text-sm text-gray-500 border-b border-gray-100">
                            {{ index + 1 }}
                        </td>
                        
                        
                        <td class="p-4 border-b border-gray-100">
                            <div class="text-sm font-semibold text-gray-900">{{ item.name }}</div>
                        </td>

                        <td class="p-4 text-sm font-mono text-gray-600 border-b border-gray-100">
                            {{ item.weight }}
                        </td>

                        <td class="p-4 border-b border-gray-100">
                            <span class="px-3 py-1 text-[10px] font-bold rounded-full border shadow-sm" 
                                :class="typeColor[item.type]">
                                {{ item.type }}
                            </span>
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