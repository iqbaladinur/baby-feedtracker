<script setup lang="ts">
import type { DailyStats } from '@/types'

defineProps<{
  stats: DailyStats
}>()
</script>

<template>
  <div class="bg-white rounded-2xl p-4 shadow-sm">
    <p class="text-xs text-gray-400 font-medium uppercase tracking-wide mb-2">Hari Ini</p>
    <div class="flex justify-around text-center">
      <div>
        <p class="text-2xl font-bold text-pink-500">{{ stats.totalSessions }}</p>
        <p class="text-xs text-gray-500">Sesi</p>
      </div>
      <div class="border-l border-gray-100 pl-4">
        <p class="text-2xl font-bold text-pink-500">{{ stats.totalMinutes }}</p>
        <p class="text-xs text-gray-500">Menit</p>
      </div>
      <div class="border-l border-gray-100 pl-4">
        <p class="text-2xl font-bold text-pink-500">{{ stats.averageDuration }}</p>
        <p class="text-xs text-gray-500">Rata-rata</p>
      </div>
    </div>
  </div>
</template>
