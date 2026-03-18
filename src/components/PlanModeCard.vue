<script setup lang="ts">
import type { FeedingPlan, DailyStats } from '@/types'
import { Baby, HeartPulse, TrendingUp, Milk } from 'lucide-vue-next'

defineProps<{
  plan: FeedingPlan
  stats: DailyStats
}>()

const iconMap: Record<string, typeof Baby> = {
  baby: Baby,
  'heart-pulse': HeartPulse,
  'trending-up': TrendingUp,
  milk: Milk,
}
</script>

<template>
  <div class="bg-white rounded-2xl p-4 shadow-sm border border-pink-100">
    <div class="flex items-center gap-2 mb-2">
      <div class="w-9 h-9 rounded-full bg-pink-50 flex items-center justify-center text-pink-400">
        <component :is="iconMap[plan.icon]" :size="20" :stroke-width="2" />
      </div>
      <div>
        <p class="text-sm font-semibold text-gray-800">{{ plan.name }}</p>
        <p class="text-xs text-gray-500">{{ plan.description }}</p>
      </div>
    </div>
    <div class="mt-2">
      <div class="flex justify-between text-xs text-gray-500 mb-1">
        <span>Target: {{ plan.dailyTargetSessions }} sesi/hari</span>
        <span>{{ stats.totalSessions }}/{{ plan.dailyTargetSessions }}</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div
          class="bg-pink-400 h-2 rounded-full transition-all"
          :style="{ width: Math.min(100, (stats.totalSessions / plan.dailyTargetSessions) * 100) + '%' }"
        />
      </div>
    </div>
  </div>
</template>
