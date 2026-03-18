<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import TimerDisplay from '@/components/TimerDisplay.vue'
import StatsBar from '@/components/StatsBar.vue'
import PlanModeCard from '@/components/PlanModeCard.vue'
import { useTimerStore } from '@/stores/timer'
import { useSessionStore } from '@/stores/session'
import { useSettingsStore } from '@/stores/settings'
import { useNotification } from '@/composables/useNotification'
import { Play, Heart } from 'lucide-vue-next'

const router = useRouter()
const timerStore = useTimerStore()
const sessionStore = useSessionStore()
const settingsStore = useSettingsStore()
const { notify } = useNotification()

const hasLastSession = computed(() => sessionStore.lastSession !== null)

const lastSessionInfo = computed(() => {
  const s = sessionStore.lastSession
  if (!s) return null
  const time = new Date(s.startTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  const sideLabel = s.side === 'left' ? 'Kiri' : s.side === 'right' ? 'Kanan' : s.side === 'both' ? 'Keduanya' : '-'
  return { time, duration: s.durationMinutes ?? 0, side: sideLabel }
})

function startFeeding() {
  const suggestedSide = sessionStore.lastSide === 'left' ? 'right' : sessionStore.lastSide === 'right' ? 'left' : null
  sessionStore.startSession(suggestedSide, settingsStore.activePlan?.id ?? null)
  timerStore.startFeeding()
  router.push('/session')
}

// When countdown reaches 0, fire notification
watch(() => timerStore.remaining, (val, oldVal) => {
  if (oldVal > 0 && val <= 0 && settingsStore.settings.notificationsEnabled) {
    notify('Waktunya Menyusui!', 'Saatnya menyusui si kecil')
  }
})

// Reset timer when all sessions are deleted
watch(() => sessionStore.lastSession, (val) => {
  if (!val && timerStore.state === 'countdown') {
    timerStore.reset()
  }
})

onMounted(() => {
  // Start countdown if there's a last session and timer is idle
  if (sessionStore.lastSession && timerStore.state === 'idle') {
    const lastEnd = sessionStore.lastSession.endTime
    if (lastEnd) {
      const nextTime = lastEnd + settingsStore.effectiveIntervalMs
      const remaining = nextTime - Date.now()
      if (remaining > 0) {
        timerStore.startCountdown(remaining)
      }
    }
  }
})
</script>

<template>
  <div class="px-4 pt-6 pb-4 max-w-lg mx-auto space-y-5">
    <!-- Header -->
    <div class="text-center">
      <h1 class="text-xl font-bold text-gray-800">FeedTracker</h1>
      <p class="text-sm text-gray-400">Pencatat Menyusui</p>
    </div>

    <!-- Timer -->
    <div class="flex justify-center">
      <TimerDisplay
        v-if="timerStore.state === 'countdown'"
        :time="timerStore.remainingFormatted"
        label="Menyusui berikutnya"
        :active="true"
      />
      <TimerDisplay
        v-else
        time="--:--"
        :label="hasLastSession ? 'Siap untuk menyusui' : 'Mulai sesi pertama'"
        :active="false"
      />
    </div>

    <!-- Quick Start -->
    <div class="flex justify-center">
      <button
        @click="startFeeding"
        class="w-20 h-20 rounded-full bg-pink-500 hover:bg-pink-600 active:scale-95 text-white shadow-lg shadow-pink-200 transition-all flex items-center justify-center"
      >
        <Play :size="28" :stroke-width="2.5" class="ml-1" />
      </button>
    </div>
    <p class="text-center text-sm text-gray-500 -mt-2">Mulai Menyusui</p>

    <!-- Stats -->
    <StatsBar :stats="sessionStore.todayStats" />

    <!-- Plan Mode -->
    <PlanModeCard
      v-if="settingsStore.activePlan"
      :plan="settingsStore.activePlan"
      :stats="sessionStore.todayStats"
    />
    <router-link
      v-else
      to="/settings"
      class="block text-center text-sm text-pink-400 hover:text-pink-600"
    >
      Aktifkan Plan Mode
    </router-link>

    <!-- Last Session -->
    <div v-if="lastSessionInfo" class="bg-white rounded-2xl p-4 shadow-sm">
      <p class="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Sesi Terakhir</p>
      <div class="flex justify-between items-center">
        <div class="flex items-center gap-3">
          <Heart :size="22" :stroke-width="2" class="text-pink-400" />
          <div>
            <p class="text-sm font-semibold text-gray-800">{{ lastSessionInfo.time }}</p>
            <p class="text-xs text-gray-500">{{ lastSessionInfo.duration }} menit &middot; {{ lastSessionInfo.side }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
