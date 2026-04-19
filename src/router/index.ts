import { createRouter, createWebHistory } from "vue-router"
import Login from "../pages/auth/Login.vue"
import AdminLayout from "../layouts/AdminLayout.vue"
import Dashboard from "../pages/Dashboard.vue"
import Karyawan from "../pages/data-master/Karyawan.vue"
import SkalaPenilaian from "../pages/data-master/SkalaPenilaian.vue"
import Periode from "../pages/data-master/Periode.vue"
import Kriteria from "../pages/data-master/Kriteria.vue"
import InputNilai from "../pages/penilaian/InputNilai.vue"
import DataPenilaian from "../pages/penilaian/DataPenilaian.vue"
import Hitung from "../pages/perhitungan/Hitung.vue"
import Hasil from "../pages/perhitungan/Hasil.vue"
import { authGuard } from "./guard"

const routes = [
    {
        path: '/login',
        component: Login,
        meta: {
            guest: true
        }
    },
    {
        path: '/',
        redirect: '/admin/dashboard'
    },
    {
        path: '/admin',
        component: AdminLayout,
        children: [
            {
                path: 'dashboard',
                component: Dashboard,
                meta: {
                    requiresAuth: true
                }
            },

            // Master Data
            {
                path: 'master-data/karyawan',
                component: Karyawan,
                meta: {
                    requiresAuth: true
                }
            },
            {
                path: 'master-data/kriteria',
                component: Kriteria,
                meta: {
                    requiresAuth: true
                }
            },
            {
                path: 'master-data/skala-penilaian',
                component: SkalaPenilaian,
                meta: {
                    requiresAuth: true
                }
            },
            {
                path: 'master-data/periode',
                component: Periode,
                meta: {
                    requiresAuth: true
                }
            },

            // Penilaian
            {
                path: 'penilaian/input-nilai',
                component: InputNilai,
                meta: {
                    requiresAuth: true
                }
            },
            {
                path: 'penilaian/data-penilaian',
                component: DataPenilaian,
                meta: {
                    requiresAuth: true
                }
            },

            // Proses SPK
            {
                path: 'proses-spk/hitung',
                component: Hitung,
                meta: {
                    requiresAuth: true
                }
            },
            {
                path: 'proses-spk/hasil',
                component: Hasil,
                meta: {
                    requiresAuth: true
                }
            },

            // Laporan
            // {
            //     path: 'laporan/hasil-penilaian',
            //     component: LaporanHasilPenilaian,
            //     meta: {
            //         requiresAuth: true
            //     }
            // },
            // {
            //     path: 'laporan/detail-karyawan',
            //     component: LaporanDetailKaryawan,
            //     meta: {
            //         requiresAuth: true
            //     }
            // },
            // {
            //     path: 'laporan/tren-performa',
            //     component: LaporanTrendPerforma,
            //     meta: {
            //         requiresAuth: true
            //     }
            // },
            // {
            //     path: 'laporan/rekomendasi',
            //     component: LaporanRekomendasi,
            //     meta: {
            //         requiresAuth: true
            //     }
            // },
            // {
            //     path: 'laporan/performa-divisi',
            //     component: LaporanPerformaDivisi,
            //     meta: {
            //         requiresAuth: true
            //     }
            // },

            // Pengaturan
            // {
            //     path: 'pengaturan',
            //     component: Pengaturan,
            //     meta: {
            //         requiresAuth: true
            //     }
            // }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(authGuard)

export default router