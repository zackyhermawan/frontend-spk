<script setup lang="ts">
import { ChevronDownIcon, ChevronRightIcon, CircleStackIcon, ClipboardDocumentListIcon, Cog6ToothIcon, CpuChipIcon, DocumentChartBarIcon, HomeIcon } from "@heroicons/vue/16/solid";
import { computed, ref, watch } from "vue"
import { useRoute } from "vue-router"

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: "toggle"): void
}>()

const route = useRoute()
const openMenu = ref<string | null>(null)

const toggleMenu = (menu: string) => {
  openMenu.value = openMenu.value === menu ? null : menu
}

const isDashboardActive = computed(()=>{
  return route.path === "/admin/dashboard"
})

const isMasterActive = computed(()=>{
  return route.path.startsWith("/admin/master-data")
})

const isPenilaianActive = computed(()=>{
  return route.path.startsWith("/admin/penilaian")
})

const isProsesSPKActive = computed(()=>{
  return route.path.startsWith("/admin/proses-spk")
})

const isLaporanActive = computed(()=>{
  return route.path.startsWith("/admin/laporan")
})

const isPengaturanActive = computed(()=>{
  return route.path === "/admin/pengaturan"
})

watch(
  () => route.path,
  (newPath) => {
    if (newPath.startsWith("/admin/master-data")) {
      openMenu.value = "master"
    } else if (newPath.startsWith("/admin/penilaian")) {
      openMenu.value = "penilaian"
    } else if (newPath.startsWith("/admin/proses-spk")) {
      openMenu.value = "proses"
    } else if (newPath.startsWith("/admin/laporan")){
      openMenu.value = "laporan"
    } else {
      openMenu.value = null
    }
  },
  { immediate: true } // <-- INI PENTING (supaya jalan saat refresh)
)
</script>

<template>
  <aside
    :class="[
      'bg-white shadow-lg h-screen transition-all duration-300 fixed md:relative z-40 flex flex-col justify-between',
      isOpen ? 'w-64' : 'w-0 md:w-20 items-center'
    ]"
  >
  
  <nav class="mt-4 space-y-1 px-3 justify-center">
    
    <div v-if="isOpen" class="px-3 py-3">
      <h2 class="text-xl font-bold text-green-600 mb-2">Admin Panel</h2>
    </div>
      <!-- Dashboard -->
      <RouterLink
        to="/admin/dashboard"
        class="flex items-center gap-3 px-3 py-3 rounded-lg transition overflow-hidden"
        :class="isDashboardActive ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
      >
        <HomeIcon class="w-5 h-5"/>
        <span v-if="isOpen">Dashboard</span>
      </RouterLink>

      <!-- Master Data -->
       <div class="relative">
        <button
          @click="toggleMenu('master')"
          class="w-full flex items-center p-3 rounded-lg transition overflow-hidden"
          :class="isMasterActive ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'" 
        >
          <div class="flex items-center gap-3">
            <CircleStackIcon class="w-5 h-5"/>
            <span v-if="isOpen">Master Data</span>
            <ChevronDownIcon :class="isOpen ? '' : 'hidden'" class="w-5 h-5"/>
          </div>
        </button>

        <!-- NORMAL SUBMENU (SIDEBAR OPEN) -->
        <div
          v-if="openMenu === 'master' && isOpen"
          class="ml-6 mt-2 space-y-1 border-l border-neutral-300"
        >

          <RouterLink
            to="/admin/master-data/karyawan"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/karyawan' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Karyawan
          </RouterLink>

          <RouterLink
            to="/admin/master-data/kriteria"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/kriteria' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Kriteria
          </RouterLink>

          <RouterLink
            to="/admin/master-data/skala-penilaian"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/skala-penilaian' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Skala Penilaian
          </RouterLink>

          <RouterLink
            to="/admin/master-data/periode"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/periode' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Periode
          </RouterLink>
        </div>

        <!-- FLOATING SUBMENU (SIDEBAR COLLAPSED) -->
        <div
          v-if="openMenu === 'master' && !isOpen"
          class="absolute left-16 top-0 bg-white shadow-xl rounded-xl w-48 p-2 border border-gray-100 z-50"
        >

          <RouterLink
            to="/admin/master-data/karyawan"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/karyawan' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Karyawan
          </RouterLink>

          <RouterLink
            to="/admin/master-data/kriteria"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/kriteria' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Kriteria
          </RouterLink>

          <RouterLink
            to="/admin/master-data/skala-penilaian"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/skala-penilaian' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Skala Penilaian
          </RouterLink>

          <RouterLink
            to="/admin/master-data/periode"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/master-data/periode' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Periode
          </RouterLink>
        </div>
      </div>

      <!-- Penilaian -->
      <div class="relative">
        <button
          @click="toggleMenu('penilaian')"
          class="w-full flex items-center p-3 rounded-lg transition overflow-hidden"
          :class="isPenilaianActive ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
        >
          <div class="flex items-center gap-3">
            <ClipboardDocumentListIcon class="w-5 h-5"/>
            <span v-if="isOpen">Penilaian</span>
            <ChevronDownIcon :class="isOpen ? '' : 'hidden'" class="w-5 h-5"/>
          </div>
        </button>

        <div
          v-if="openMenu === 'penilaian' && isOpen" 
          class="ml-6 mt-2 space-y-1 border-l border-neutral-300"
        >
        
        <RouterLink
            to="/admin/penilaian/input-nilai"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/penilaian/input-nilai' ? 'bg-blue-700 text-white' :'hover:bg-blue-100'"
            >
            Input Nilai
        </RouterLink>

        <RouterLink
        to="/admin/penilaian/data-penilaian"
        class="block pl-6 pr-3 py-2 text-sm rounded-lg"
        :class="route.path === '/admin/penilaian/data-penilaian' ? 'bg-blue-700 text-white' :'hover:bg-blue-100'"
        >
        Data Penilaian
        </RouterLink>
        </div>

        <div
          v-if="openMenu === 'penilaian' && !isOpen"
          class="absolute left-16 top-0 bg-white shadow-xl rounded-xl w-48 p-2 border border-gray-100 z-50"
        >
          <RouterLink
            to="/admin/penilaian/data-penilaian"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/penilaian/data-penilaian' ? 'bg-blue-700 text-white' :'hover:bg-blue-100'"
          >
            Data Penilaian
          </RouterLink>

          <RouterLink
            to="/admin/penilaian/input-nilai"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/penilaian/input-nilai' ? 'bg-blue-700 text-white' :'hover:bg-blue-100'"
          >
            Input Nilai
          </RouterLink>
        </div>
      </div>

      <!--  Proses SPK -->
      <div class="relative ">
        <button
          @click="toggleMenu('proses')"
          class="w-full flex items-center justify-between p-3 rounded-lg transition "
          :class="isProsesSPKActive ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
        >
          <div class="flex items-center gap-3">
            <CpuChipIcon class="w-5 h-5"/>
            <span v-if="isOpen">Perhitungan</span>
            <ChevronDownIcon :class="isOpen ? '' : 'hidden'" class="w-5 h-5"/>
          </div>
        </button>

        <!-- NORMAL SUBMENU (SIDEBAR OPEN) -->
        <div
          v-if="openMenu === 'proses' && isOpen"
          class="ml-6 mt-2 space-y-1 border-l border-neutral-300"
        >
          <RouterLink
            to="/admin/proses-spk/hitung"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/proses-spk/hitung' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Proses SAW
          </RouterLink>

          <RouterLink
            to="/admin/proses-spk/hasil"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/proses-spk/hasil' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Hasil Perhitungan
          </RouterLink>
        </div>

        <!-- FLOATING SUBMENU (SIDEBAR COLLAPSED) -->
        <div
          v-if="openMenu === 'proses' && !isOpen"
          class="absolute left-16 top-0 bg-white shadow-xl rounded-xl w-48 p-2 border border-gray-100 z-50"
        >
          <RouterLink
            to="/admin/proses-spk/hitung"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/proses-spk/hitung' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Hitung
          </RouterLink>

          <RouterLink
            to="/admin/proses-spk/hasil"
            class="block px-3 py-2 text-sm rounded-lg "
            :class="route.path === '/admin/proses-spk/hasil' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Hasil & Ranking
          </RouterLink>
        </div>
      </div>

      <!-- Laporan -->
      <!-- <div class="relative ">
        <button
          @click="toggleMenu('laporan')"
          class="w-full flex items-center justify-between p-3 rounded-lg transition "
          :class="isLaporanActive ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
        >
          <div class="flex items-center gap-3">
            <DocumentChartBarIcon class="w-5 h-5"/>
            <span v-if="isOpen">Laporan</span>
            <ChevronDownIcon :class="isOpen ? '' : 'hidden'" class="w-5 h-5"/>
          </div>
        </button> -->

        <!-- NORMAL SUBMENU (SIDEBAR OPEN) -->
        <!-- <div
          v-if="openMenu === 'laporan' && isOpen"
          class="ml-6 mt-2 space-y-1 border-l border-neutral-300"
        >
          <RouterLink
            to="/admin/laporan/hasil-penilaian"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/hasil-penilaian' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Hasil Penilaian
          </RouterLink>

          <RouterLink
            to="/admin/laporan/detail-karyawan"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/detail-karyawan' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Detail Karyawan
          </RouterLink>

          <RouterLink
            to="/admin/laporan/tren-performa"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/tren-performa' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Tren Performa
          </RouterLink>

          <RouterLink
            to="/admin/laporan/rekomendasi"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/rekomendasi' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Rekomendasi
          </RouterLink>

          <RouterLink
            to="/admin/laporan/performa-divisi"
            class="block pl-6 pr-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/performa-divisi' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Performa Divisi
          </RouterLink>
        </div> -->

        <!-- FLOATING SUBMENU (SIDEBAR COLLAPSED) -->
        <!-- <div
          v-if="openMenu === 'laporan' && !isOpen"
          class="absolute left-16 top-0 bg-white shadow-xl rounded-xl w-48 p-2 border border-gray-100 z-50"
        >
          <RouterLink
            to="/admin/laporan/hasil-penilaian"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/hasil-penilaian' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Hasil Penilaian
          </RouterLink>

          <RouterLink
            to="/admin/laporan/detail-karyawan"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/detail-karyawan' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Detail Karyawan
          </RouterLink>

          <RouterLink
            to="/admin/laporan/tren-performa"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/tren-performa' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Tren Performa
          </RouterLink>

          <RouterLink
            to="/admin/laporan/rekomendasi"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/rekomendasi' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Rekomendasi
          </RouterLink>

          <RouterLink
            to="/admin/laporan/performa-divisi"
            class="block px-3 py-2 text-sm rounded-lg"
            :class="route.path === '/admin/laporan/performa-divisi' ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
          >
            Performa Divisi
          </RouterLink>
        </div>
      </div> -->

      <!-- Settings -->
      <RouterLink
        to="/admin/pengaturan"
        class="flex items-center gap-3 p-3 rounded-lg  transition"
        :class="isPengaturanActive ? 'bg-blue-700 text-white' : 'hover:bg-blue-100'"
      >
        <Cog6ToothIcon class="w-5 h-5 "/>
        <span v-if="isOpen">Pengaturan</span>
      </RouterLink>
    </nav>

    <div :class="isOpen ? 'p-2' : 'py-2'">
      <div @click="emit('toggle')" class="flex items-center justify-center transition-all duration-300 cursor-pointer w-full bg-blue-100 p-2 rounded-lg">
        <ChevronRightIcon :class="isOpen ? 'rotate-180' : ''" class="w-12 h-12 text-blue-700"/>
      </div>
    </div>
  </aside>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
</style>