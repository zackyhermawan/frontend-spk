<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/16/solid';
import { computed } from 'vue';

interface Props {
    currentPage: number
    lastPage: number
}

const props = defineProps<Props>()

const emit = defineEmits<{(e: 'change', page: number): void}>()

const goToPage = (page: number) => {
    if(page < 1 || page > props.lastPage) return

    emit('change', page)
}

const pages = computed(()=>{
    const total = props.lastPage
    const current = props.currentPage

    const result: (number | string)[] = []

    if(total <= 6) {
        for(let i=1; i<=total; i++) {
            result.push(i)
        }
    } else {
        result.push(1)

        if(current > 3){
            result.push("...")
        }

        const start = Math.max(2, current - 1)
        const end = Math.min(total - 1, current + 1)

        for(let i=start;i<=end;i++){
            result.push(i)
        }

        if(current < total - 2){
            result.push("...")
        }

        result.push(total)
    }

    return result
})

</script>

<template>
    <div class="flex items-center justify-center gap-2">
        <div @click="goToPage(currentPage - 1)" class="flex items-center justify-center w-8 h-8 rounded-md" :class="currentPage === 1 ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-300 cursor-pointer hover:bg-gray-400'">
            <ChevronLeftIcon class="w-6 h-6 text-gray-600"/>
        </div>

        <template v-for="page in pages">
            <span v-if="page === '...'" class="px-1">
                ...
            </span>

            <div v-else @click="goToPage(page as number)" class="flex items-center justify-center w-8 h-8 rounded-md text-sm cursor-pointer" :class="page === currentPage ? 'bg-blue-500 text-white' : 'border border-neutral-400 hover:bg-gray-100'">{{ page }}</div>
        </template>
        
        <div @click="goToPage(currentPage + 1)" class="flex items-center justify-center w-8 h-8 rounded-md" :class="currentPage === lastPage ? 'bg-gray-200 cursor-not-allowed' : 'bg-gray-300 cursor-pointer hover:bg-gray-400'">
            <ChevronRightIcon class="w-6 h-6 text-gray-600"/>
        </div>
    </div>
</template>