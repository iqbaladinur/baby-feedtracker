<script setup lang="ts">
import { ref } from 'vue'
import type { FeedingSession } from '@/types'
import { Heart, Trash2 } from 'lucide-vue-next'

defineProps<{
  session: FeedingSession
}>()

defineEmits<{
  delete: [id: string]
}>()

const showConfirm = ref(false)

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}

function sideLabel(side: string | null): string {
  if (side === 'left') return 'Kiri'
  if (side === 'right') return 'Kanan'
  if (side === 'both') return 'Keduanya'
  return '-'
}
</script>

<template>
  <div class="bg-white rounded-xl p-3 shadow-sm">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 shrink-0">
          <Heart :size="20" :stroke-width="2" />
        </div>
        <div class="min-w-0">
          <p class="text-sm font-semibold text-gray-800">{{ formatTime(session.startTime) }}</p>
          <p class="text-xs text-gray-500 truncate">
            {{ session.durationMinutes ?? 0 }} menit &middot; {{ sideLabel(session.side) }}
            <span v-if="session.notes" class="text-gray-400"> &middot; {{ session.notes }}</span>
          </p>
        </div>
      </div>
      <button
        v-if="!showConfirm"
        @click="showConfirm = true"
        class="text-gray-300 hover:text-red-400 active:text-red-500 transition-colors p-2 -mr-1 shrink-0"
      >
        <Trash2 :size="16" :stroke-width="2" />
      </button>
    </div>
    <!-- Delete confirmation -->
    <div v-if="showConfirm" class="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-gray-100">
      <span class="text-xs text-gray-400 mr-auto">Hapus sesi ini?</span>
      <button
        @click="showConfirm = false"
        class="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        Batal
      </button>
      <button
        @click="$emit('delete', session.id)"
        class="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-red-400 hover:bg-red-500 transition-colors"
      >
        Hapus
      </button>
    </div>
  </div>
</template>
