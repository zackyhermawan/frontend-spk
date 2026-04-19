<script setup lang="ts">
import { ref } from "vue"
import Sidebar from "../components/Sidebar.vue"

const isOpen = ref(true)


</script>

<template>
  <div class="h-screen flex bg-gray-100 overflow-hidden">

    <!-- Sidebar -->
    <Sidebar :isOpen="isOpen" @toggle="isOpen = !isOpen"/>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">

      <!-- Scrollable Content -->
      <main class="flex-1 overflow-y-auto p-6">
        <router-view />
      </main>

    </div>
  </div>
</template>