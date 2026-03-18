<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import TimerDisplay from '@/components/TimerDisplay.vue'
import { useTimerStore } from '@/stores/timer'
import { useSessionStore } from '@/stores/session'
import { useSettingsStore } from '@/stores/settings'
import { ArrowLeft, ArrowRight, Maximize, CircleCheck } from 'lucide-vue-next'

const router = useRouter()
const timerStore = useTimerStore()
const sessionStore = useSessionStore()
const settingsStore = useSettingsStore()

const notes = ref('')
const selectedSide = ref<'left' | 'right' | 'both'>(
  sessionStore.activeSession?.side ?? 'left'
)

onMounted(() => {
  if (!sessionStore.activeSession) {
    router.replace('/')
  }
})

function selectSide(side: 'left' | 'right' | 'both') {
  selectedSide.value = side
  sessionStore.updateActiveSide(side)
}

async function finish() {
  sessionStore.updateActiveSide(selectedSide.value)
  timerStore.stopFeeding()
  await sessionStore.endSession(notes.value)
  // Start countdown for next feeding
  timerStore.startCountdown(settingsStore.effectiveIntervalMs)
  router.replace('/')
}

function cancel() {
  timerStore.stopFeeding()
  sessionStore.cancelSession()
  router.replace('/')
}

const sides = [
  { value: 'left' as const, label: 'Kiri', icon: ArrowLeft },
  { value: 'right' as const, label: 'Kanan', icon: ArrowRight },
  { value: 'both' as const, label: 'Keduanya', icon: Maximize },
]
</script>

<template>
  <div class="min-h-dvh bg-pink-50 flex flex-col items-center justify-center px-4 py-8">
    <!-- Timer -->
    <TimerDisplay
      :time="timerStore.elapsedFormatted"
      label="Durasi menyusui"
      :active="true"
    />

    <!-- Side Selector -->
    <div class="grid grid-cols-3 gap-3 mt-8 w-full max-w-sm">
      <button
        v-for="side in sides"
        :key="side.value"
        @click="selectSide(side.value)"
        class="flex flex-col items-center justify-center gap-1.5 py-4 rounded-2xl text-sm font-medium transition-all"
        :class="selectedSide === side.value
          ? 'bg-pink-500 text-white shadow-md shadow-pink-200'
          : 'bg-white text-gray-600 border border-gray-200'"
      >
        <component :is="side.icon" :size="22" :stroke-width="2" />
        <span>{{ side.label }}</span>
      </button>
    </div>

    <!-- Notes -->
    <div class="w-full max-w-sm mt-6">
      <input
        v-model="notes"
        type="text"
        placeholder="Catatan (opsional)..."
        class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-pink-300 focus:ring-2 focus:ring-pink-100"
      />
    </div>

    <!-- Actions -->
    <div class="mt-8 flex flex-col items-center gap-3">
      <button
        @click="finish"
        class="w-20 h-20 rounded-full bg-emerald-400 hover:bg-emerald-500 active:scale-95 text-white shadow-lg shadow-emerald-200 transition-all flex items-center justify-center"
      >
        <CircleCheck :size="32" :stroke-width="2" />
      </button>
      <p class="text-sm text-gray-500">Selesai</p>

      <button
        @click="cancel"
        class="text-sm text-gray-400 hover:text-red-400 mt-2 transition-colors"
      >
        Batalkan
      </button>
    </div>
  </div>
</template>
