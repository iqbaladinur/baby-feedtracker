<script setup lang="ts">
import { AlertTriangle } from 'lucide-vue-next'

defineProps<{
  scheduledTime: number
}>()

defineEmits<{
  dismiss: []
}>()

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="bg-amber-50 border-b border-amber-200 px-4 py-3 flex items-center justify-between">
    <div class="flex items-center gap-2">
      <AlertTriangle :size="18" :stroke-width="2" class="text-amber-600" />
      <p class="text-amber-800 text-sm">
        Jadwal menyusui pukul <strong>{{ formatTime(scheduledTime) }}</strong> terlewat
      </p>
    </div>
    <button
      @click="$emit('dismiss')"
      class="text-amber-600 hover:text-amber-800 text-sm font-medium px-2 py-1"
    >
      OK
    </button>
  </div>
</template>
